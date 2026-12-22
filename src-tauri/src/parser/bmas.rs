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
        ensure_dir(base_dir)?;
        let path = Self::file_path(base_dir);
        let content = serde_json::to_string_pretty(meta)
            .map_err(|e| format!("Fehler beim Serialisieren von App.bmas: {e}"))?;
        write_atomic(&path, &content)
    }

    pub fn load_meta(base_dir: &Path) -> Result<AppStorageMeta, String> {
        let path = Self::file_path(base_dir);
        if !path.exists() {
            return Ok(AppStorageMeta::default());
        }
        let raw = fs::read_to_string(&path)
            .map_err(|e| format!("Fehler beim Lesen von App.bmas: {e}"))?;
        serde_json::from_str(&raw)
            .map_err(|e| format!("Fehler beim Parsen von App.bmas: {e}"))
    }
}