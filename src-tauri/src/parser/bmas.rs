use super::{ensure_dir, write_atomic};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Serialize, Deserialize, Default)]
pub struct AppStorageMeta {
    #[serde(default = "default_version")]
    pub version: u32,
    pub lang: Option<String>,
    pub theme: Option<String>,
    #[serde(rename = "defaultUnit")]
    pub default_unit: Option<String>,
    pub categories: Option<Value>,
    #[serde(rename = "labelColors")]
    pub label_colors: Option<Value>,
    #[serde(rename = "calculatorState")]
    pub calculator_state: Option<Value>,
}

fn default_version() -> u32 {
    1
}

pub struct BmasParser;

impl BmasParser {
    pub fn file_path(base_dir: &Path) -> PathBuf {
        base_dir.join("App.bmas")
    }

    pub fn save_meta(base_dir: &Path, meta: &AppStorageMeta) -> Result<(), String> {
        use super::{write_atomic_bytes, BinWriter};
        ensure_dir(base_dir)?;
        let path = Self::file_path(base_dir);

        let mut w = BinWriter::new(b"BMAS", meta.version as u16);
        w.write_u32(meta.version);
        w.write_opt_str(meta.lang.as_deref());
        w.write_opt_str(meta.theme.as_deref());
        w.write_opt_str(meta.default_unit.as_deref());

        let extra = serde_json::json!({
            "categories": meta.categories,
            "labelColors": meta.label_colors,
            "calculatorState": meta.calculator_state
        });
        let extra_compact = serde_json::to_string(&extra)
            .map_err(|e| format!("Fehler beim Serialisieren von App.bmas-Metadaten: {e}"))?;
        w.write_str(&extra_compact);

        let bytes = w.finish_with_checksum();
        write_atomic_bytes(&path, &bytes)
    }

    pub fn load_meta(base_dir: &Path) -> Result<AppStorageMeta, String> {
        use super::BinReader;
        let path = Self::file_path(base_dir);
        if !path.exists() {
            return Ok(AppStorageMeta::default());
        }
        let raw = fs::read(&path)
            .map_err(|e| format!("Fehler beim Lesen von App.bmas: {e}"))?;

        if let Ok(mut r) = BinReader::new(&raw, b"BMAS") {
            let version = r.read_u32()?;
            let lang = r.read_opt_str()?;
            let theme = r.read_opt_str()?;
            let default_unit = r.read_opt_str()?;
            let extra_str = r.read_str()?;
            let extra: Value = serde_json::from_str(&extra_str)
                .map_err(|e| format!("Fehler beim Parsen von App.bmas-Metadaten: {e}"))?;

            return Ok(AppStorageMeta {
                version,
                lang,
                theme,
                default_unit,
                categories: extra.get("categories").cloned().filter(|v| !v.is_null()),
                label_colors: extra.get("labelColors").cloned().filter(|v| !v.is_null()),
                calculator_state: extra.get("calculatorState").cloned().filter(|v| !v.is_null()),
            });
        }

        // Fallback für bestehende JSON-basierte App.bmas-Dateien
        serde_json::from_slice(&raw)
            .map_err(|e| format!("Fehler beim Parsen von App.bmas: {e}"))
    }
}