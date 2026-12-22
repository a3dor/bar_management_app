use serde::{de::DeserializeOwned, Deserialize, Serialize};
use serde_json::Value;
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};
use tauri::AppHandle;

pub mod bmab;
pub mod bmad;
pub mod bmae;
pub mod bmag;
pub mod bmai;
pub mod bmas;

pub use bmab::BmabParser;
pub use bmad::BmadParser;
pub use bmae::BmaeParser;
pub use bmag::BmagParser;
pub use bmai::BmaiParser;
pub use bmas::BmasParser;

/// Gemeinsames Interface für alle Bar-Management-App-Dateiformate.
pub trait BmaParser {
    type Item: Serialize + DeserializeOwned;

    fn extension() -> &'static str;
    fn subdir() -> &'static str;
    fn extract_id(item: &Self::Item) -> Result<String, String>;
    fn encode_item(item: &Self::Item) -> Result<Vec<u8>, String>;
    fn decode_item(bytes: &[u8]) -> Result<Self::Item, String>;

    fn file_path(base_dir: &Path, id: &str) -> Result<PathBuf, String> {
        let safe_id = sanitize_id(id)?;
        let dir = base_dir.join(Self::subdir());
        Ok(dir.join(format!("{}.{}", safe_id, Self::extension())))
    }

    fn save_item(base_dir: &Path, item: &Self::Item) -> Result<PathBuf, String> {
        let id = Self::extract_id(item)?;
        let dir = base_dir.join(Self::subdir());
        ensure_dir(&dir)?;
        let path = Self::file_path(base_dir, &id)?;
        let bytes = Self::encode_item(item)?;
        write_atomic_bytes(&path, &bytes)?;
        Ok(path)
    }

    fn load_item(path: &Path) -> Result<Self::Item, String> {
        let raw = fs::read(path)
            .map_err(|e| format!("Fehler beim Lesen von {}: {e}", path.display()))?;
        Self::decode_item(&raw)
            .map_err(|e| format!("Fehler beim Parsen von {}: {e}", path.display()))
    }

    fn load_all(base_dir: &Path) -> Result<Vec<Self::Item>, String> {
        let dir = base_dir.join(Self::subdir());
        if !dir.exists() {
            return Ok(Vec::new());
        }

        let expected_ext = Self::extension();
        let mut items = Vec::new();

        let entries = fs::read_dir(&dir)
            .map_err(|e| format!("Fehler beim Lesen von {}: {e}", dir.display()))?;

        for entry in entries {
            let entry = entry.map_err(|e| format!("Verzeichniseintrag fehlerhaft: {e}"))?;
            let path = entry.path();
            if !path.is_file() {
                continue;
            }
            let is_match = path
                .extension()
                .and_then(|s| s.to_str())
                .map(|ext| ext.eq_ignore_ascii_case(expected_ext))
                .unwrap_or(false);

            if is_match {
                items.push(Self::load_item(&path)?);
            }
        }

        Ok(items)
    }

    fn delete_item(base_dir: &Path, id: &str) -> Result<(), String> {
        let path = Self::file_path(base_dir, id)?;
        if path.exists() {
            fs::remove_file(&path)
                .map_err(|e| format!("Fehler beim Löschen von {}: {e}", path.display()))?;
        }
        Ok(())
    }
}

pub(crate) fn ensure_dir(dir: &Path) -> Result<(), String> {
    if !dir.exists() {
        fs::create_dir_all(dir)
            .map_err(|e| format!("Fehler beim Erstellen von {}: {e}", dir.display()))?;
    }
    Ok(())
}

/// Bereinigt IDs für plattformübergreifende Dateinamen (Linux & Windows).
pub(crate) fn sanitize_id(id: &str) -> Result<String, String> {
    let trimmed = id.trim();
    if trimmed.is_empty() {
        return Err("Leere ID ist nicht erlaubt.".to_string());
    }
    let sanitized: String = trimmed
        .chars()
        .map(|c| match c {
            'a'..='z' | 'A'..='Z' | '0'..='9' | '-' | '_' => c,
            _ => '_',
        })
        .collect();

    if sanitized.is_empty() || sanitized == "." || sanitized == ".." {
        return Err(format!("Ungültige ID: {id}"));
    }
    Ok(sanitized)
}

/// Schreibt Dateien über eine Temp-Datei im selben Verzeichnis (verhindert korrupte Dateien).
pub(crate) fn write_atomic(target: &Path, content: &str) -> Result<(), String> {
    write_atomic_bytes(target, content.as_bytes())
}

pub(crate) fn write_atomic_bytes(target: &Path, bytes: &[u8]) -> Result<(), String> {
    let parent = target
        .parent()
        .ok_or_else(|| format!("Kein Elternverzeichnis für {}", target.display()))?;
    ensure_dir(parent)?;

    let file_name = target
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("data.tmp");
    let tmp_path = parent.join(format!(".{file_name}.tmp.{}", std::process::id()));

    fs::write(&tmp_path, bytes)
        .map_err(|e| format!("Fehler beim Schreiben der Temp-Datei {}: {e}", tmp_path.display()))?;

    if target.exists() {
        #[cfg(windows)]
        {
            let _ = fs::remove_file(target);
        }
    }

    fs::rename(&tmp_path, target).map_err(|e| {
        let _ = fs::remove_file(&tmp_path);
        format!("Fehler beim Ersetzen von {}: {e}", target.display())
    })
}

pub(crate) struct BinWriter(Vec<u8>);

impl BinWriter {
    pub fn new(magic: &[u8; 4], version: u16) -> Self {
        let mut buf = Vec::with_capacity(128);
        buf.extend_from_slice(magic);
        buf.extend_from_slice(&version.to_le_bytes());
        Self(buf)
    }

    pub fn write_u8(&mut self, v: u8) {
        self.0.push(v);
    }

    pub fn write_u32(&mut self, v: u32) {
        self.0.extend_from_slice(&v.to_le_bytes());
    }

    pub fn write_f64(&mut self, v: f64) {
        self.0.extend_from_slice(&v.to_le_bytes());
    }

    pub fn write_str(&mut self, s: &str) {
        let bytes = s.as_bytes();
        self.write_u32(bytes.len() as u32);
        self.0.extend_from_slice(bytes);
    }

    pub fn write_opt_str(&mut self, s: Option<&str>) {
        match s {
            Some(v) => {
                self.write_u8(1);
                self.write_str(v);
            }
            None => self.write_u8(0),
        }
    }

    pub fn write_opt_f64(&mut self, v: Option<f64>) {
        match v {
            Some(n) => {
                self.write_u8(1);
                self.write_f64(n);
            }
            None => self.write_u8(0),
        }
    }

    pub fn write_str_list(&mut self, items: &[String]) {
        self.write_u32(items.len() as u32);
        for item in items {
            self.write_str(item);
        }
    }

    pub fn finish_with_checksum(mut self) -> Vec<u8> {
        let checksum = fnv1a_64(&self.0);
        self.0.extend_from_slice(&checksum.to_le_bytes());
        self.0
    }
}

pub(crate) struct BinReader<'a> {
    data: &'a [u8],
    pos: usize,
}

impl<'a> BinReader<'a> {
    pub fn new(bytes: &'a [u8], expected_magic: &[u8; 4]) -> Result<Self, String> {
        if bytes.len() < 14 {
            return Err("Binärdatei ist zu kurz.".to_string());
        }
        if &bytes[0..4] != expected_magic {
            return Err("Ungültiger Magic-Header.".to_string());
        }
        let payload_end = bytes.len() - 8;
        let expected_sum = u64::from_le_bytes(bytes[payload_end..].try_into().unwrap());
        let actual_sum = fnv1a_64(&bytes[..payload_end]);
        if expected_sum != actual_sum {
            return Err("Prüfsumme stimmt nicht überein (Datei beschädigt).".to_string());
        }
        let _version = u16::from_le_bytes(bytes[4..6].try_into().unwrap());
        Ok(Self {
            data: &bytes[..payload_end],
            pos: 6,
        })
    }

    pub fn read_u8(&mut self) -> Result<u8, String> {
        if self.pos >= self.data.len() {
            return Err("Unerwartetes Dateiende (u8).".to_string());
        }
        let v = self.data[self.pos];
        self.pos += 1;
        Ok(v)
    }

    pub fn read_u32(&mut self) -> Result<u32, String> {
        if self.pos + 4 > self.data.len() {
            return Err("Unerwartetes Dateiende (u32).".to_string());
        }
        let v = u32::from_le_bytes(self.data[self.pos..self.pos + 4].try_into().unwrap());
        self.pos += 4;
        Ok(v)
    }

    pub fn read_f64(&mut self) -> Result<f64, String> {
        if self.pos + 8 > self.data.len() {
            return Err("Unerwartetes Dateiende (f64).".to_string());
        }
        let v = f64::from_le_bytes(self.data[self.pos..self.pos + 8].try_into().unwrap());
        self.pos += 8;
        Ok(v)
    }

    pub fn read_str(&mut self) -> Result<String, String> {
        let len = self.read_u32()? as usize;
        if self.pos + len > self.data.len() {
            return Err("Unerwartetes Dateiende (str).".to_string());
        }
        let s = std::str::from_utf8(&self.data[self.pos..self.pos + len])
            .map_err(|e| format!("Ungültiges UTF-8: {e}"))?
            .to_owned();
        self.pos += len;
        Ok(s)
    }

    pub fn read_opt_str(&mut self) -> Result<Option<String>, String> {
        match self.read_u8()? {
            0 => Ok(None),
            1 => Ok(Some(self.read_str()?)),
            tag => Err(format!("Ungültiges Option-Flag: {tag}")),
        }
    }

    pub fn read_opt_f64(&mut self) -> Result<Option<f64>, String> {
        match self.read_u8()? {
            0 => Ok(None),
            1 => Ok(Some(self.read_f64()?)),
            tag => Err(format!("Ungültiges Option-Flag: {tag}")),
        }
    }

    pub fn read_str_list(&mut self) -> Result<Vec<String>, String> {
        let count = self.read_u32()? as usize;
        let mut list = Vec::with_capacity(count);
        for _ in 0..count {
            list.push(self.read_str()?);
        }
        Ok(list)
    }
}

pub(crate) fn fnv1a_64(bytes: &[u8]) -> u64 {
    let mut hash: u64 = 0xcbf29ce484222325;
    for &b in bytes {
        hash ^= b as u64;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    hash
}

fn sync_dir_ids<P: BmaParser<Item = Value>>(
    base_dir: &Path,
    items: &[Value],
) -> Result<(), String> {
    let mut keep_stems = HashSet::new();
    for item in items {
        let id = P::extract_id(item)?;
        P::save_item(base_dir, item)?;
        keep_stems.insert(sanitize_id(&id)?);
    }

    let dir = base_dir.join(P::subdir());
    if !dir.exists() {
        return Ok(());
    }

    let ext = P::extension();
    let entries = fs::read_dir(&dir)
        .map_err(|e| format!("Fehler beim Lesen von {}: {e}", dir.display()))?;

    for entry in entries {
        let entry = entry.map_err(|e| format!("Verzeichniseintrag fehlerhaft: {e}"))?;
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        let matches_ext = path
            .extension()
            .and_then(|s| s.to_str())
            .map(|e| e.eq_ignore_ascii_case(ext))
            .unwrap_or(false);
        if !matches_ext {
            continue;
        }
        let stem = path
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("");
        if !keep_stems.contains(stem) {
            fs::remove_file(&path)
                .map_err(|e| format!("Fehler beim Entfernen veralteter Datei {}: {e}", path.display()))?;
        }
    }

    Ok(())
}

#[derive(Debug, Serialize, Deserialize, Default)]
struct StatePayload {
    lang: Option<String>,
    theme: Option<String>,
    #[serde(rename = "defaultUnit")]
    default_unit: Option<String>,
    categories: Option<Value>,
    #[serde(rename = "labelColors")]
    label_colors: Option<Value>,
    #[serde(rename = "calculatorState")]
    calculator_state: Option<Value>,
    #[serde(default)]
    drinks: Vec<Value>,
    #[serde(default)]
    equipment: Vec<Value>,
    #[serde(default)]
    glasses: Vec<Value>,
    #[serde(default)]
    ingredients: Vec<Value>,
    #[serde(default)]
    bars: Vec<Value>,
}

pub(crate) fn save_state_split(app: AppHandle, state_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let payload: StatePayload = serde_json::from_str(&state_json)
        .map_err(|e| format!("Ungültiges State-JSON: {e}"))?;

    sync_dir_ids::<BmadParser>(&base_dir, &payload.drinks)?;
    sync_dir_ids::<BmaeParser>(&base_dir, &payload.equipment)?;
    sync_dir_ids::<BmagParser>(&base_dir, &payload.glasses)?;
    sync_dir_ids::<BmaiParser>(&base_dir, &payload.ingredients)?;
    sync_dir_ids::<BmabParser>(&base_dir, &payload.bars)?;

    let app_meta = bmas::AppStorageMeta {
        version: 1,
        lang: payload.lang,
        theme: payload.theme,
        default_unit: payload.default_unit,
        categories: payload.categories,
        label_colors: payload.label_colors,
        calculator_state: payload.calculator_state,
    };
    BmasParser::save_meta(&base_dir, &app_meta)?;
    Ok(())
}

pub(crate) fn load_state_split(app: AppHandle) -> Result<String, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let bmas_path = BmasParser::file_path(&base_dir);

    if !bmas_path.exists() {
        let legacy_path = base_dir.join("bar_book_data.json");
        if legacy_path.exists() {
            return fs::read_to_string(&legacy_path)
                .map_err(|e| format!("Fehler beim Lesen der Legacy-Datei: {e}"));
        }
        return Ok("{}".to_string());
    }

    let meta = BmasParser::load_meta(&base_dir)?;
    let drinks = BmadParser::load_all(&base_dir)?;
    let equipment = BmaeParser::load_all(&base_dir)?;
    let glasses = BmagParser::load_all(&base_dir)?;
    let ingredients = BmaiParser::load_all(&base_dir)?;
    let bars = BmabParser::load_all(&base_dir)?;

    let combined = serde_json::json!({
        "lang": meta.lang,
        "theme": meta.theme,
        "defaultUnit": meta.default_unit,
        "categories": meta.categories,
        "labelColors": meta.label_colors,
        "calculatorState": meta.calculator_state,
        "drinks": drinks,
        "equipment": equipment,
        "glasses": glasses,
        "ingredients": ingredients,
        "bars": bars
    });

    serde_json::to_string(&combined)
        .map_err(|e| format!("Fehler beim Zusammensetzen des States: {e}"))
}

// --- Tauri Commands ---

#[tauri::command]
pub fn save_drink_bmad(app: AppHandle, drink_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let item: Value = serde_json::from_str(&drink_json).map_err(|e| e.to_string())?;
    BmadParser::save_item(&base_dir, &item).map(|_| ())
}

#[tauri::command]
pub fn load_drinks_bmad(app: AppHandle) -> Result<Vec<Value>, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmadParser::load_all(&base_dir)
}

#[tauri::command]
pub fn delete_drink_bmad(app: AppHandle, id: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmadParser::delete_item(&base_dir, &id)
}

#[tauri::command]
pub fn save_equipment_bmae(app: AppHandle, equipment_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let item: Value = serde_json::from_str(&equipment_json).map_err(|e| e.to_string())?;
    BmaeParser::save_item(&base_dir, &item).map(|_| ())
}

#[tauri::command]
pub fn load_equipment_bmae(app: AppHandle) -> Result<Vec<Value>, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmaeParser::load_all(&base_dir)
}

#[tauri::command]
pub fn delete_equipment_bmae(app: AppHandle, id: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmaeParser::delete_item(&base_dir, &id)
}

#[tauri::command]
pub fn save_glass_bmag(app: AppHandle, glass_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let item: Value = serde_json::from_str(&glass_json).map_err(|e| e.to_string())?;
    BmagParser::save_item(&base_dir, &item).map(|_| ())
}

#[tauri::command]
pub fn load_glasses_bmag(app: AppHandle) -> Result<Vec<Value>, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmagParser::load_all(&base_dir)
}

#[tauri::command]
pub fn delete_glass_bmag(app: AppHandle, id: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmagParser::delete_item(&base_dir, &id)
}

#[tauri::command]
pub fn save_ingredient_bmai(app: AppHandle, ingredient_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let item: Value = serde_json::from_str(&ingredient_json).map_err(|e| e.to_string())?;
    BmaiParser::save_item(&base_dir, &item).map(|_| ())
}

#[tauri::command]
pub fn load_ingredients_bmai(app: AppHandle) -> Result<Vec<Value>, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmaiParser::load_all(&base_dir)
}

#[tauri::command]
pub fn delete_ingredient_bmai(app: AppHandle, id: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmaiParser::delete_item(&base_dir, &id)
}

#[tauri::command]
pub fn save_bar_bmab(app: AppHandle, bar_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let item: Value = serde_json::from_str(&bar_json).map_err(|e| e.to_string())?;
    BmabParser::save_item(&base_dir, &item).map(|_| ())
}

#[tauri::command]
pub fn load_bars_bmab(app: AppHandle) -> Result<Vec<Value>, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmabParser::load_all(&base_dir)
}

#[tauri::command]
pub fn delete_bar_bmab(app: AppHandle, id: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmabParser::delete_item(&base_dir, &id)
}

#[tauri::command]
pub fn save_app_bmas(app: AppHandle, meta_json: String) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let meta: bmas::AppStorageMeta = serde_json::from_str(&meta_json).map_err(|e| e.to_string())?;
    BmasParser::save_meta(&base_dir, &meta)
}

#[tauri::command]
pub fn load_app_bmas(app: AppHandle) -> Result<bmas::AppStorageMeta, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    BmasParser::load_meta(&base_dir)
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BarZipExportRequest {
    pub zip_path: String,
    pub bar: Value,
    #[serde(default)]
    pub drinks: Vec<Value>,
    #[serde(default)]
    pub ingredients: Vec<Value>,
    #[serde(default)]
    pub glasses: Vec<Value>,
    #[serde(default)]
    pub equipment: Vec<Value>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct BarZipImportResult {
    pub bar: Value,
    pub drinks: Vec<Value>,
    pub ingredients: Vec<Value>,
    pub glasses: Vec<Value>,
    pub equipment: Vec<Value>,
}

fn write_zip_item<P: BmaParser<Item = Value>>(
    writer: &mut zip::ZipWriter<fs::File>,
    options: zip::write::SimpleFileOptions,
    item: &Value,
) -> Result<(), String> {
    let id = P::extract_id(item)?;
    let safe_id = sanitize_id(&id)?;
    let archive_path = format!("{}/{}.{}", P::subdir(), safe_id, P::extension());
    writer
        .start_file(archive_path, options)
        .map_err(|e| format!("ZIP-Eintrag fehlgeschlagen: {e}"))?;
    let bytes = P::encode_item(item)
        .map_err(|e| format!("Serialisierung fehlgeschlagen: {e}"))?;
    std::io::Write::write_all(writer, &bytes)
        .map_err(|e| format!("Schreiben ins ZIP fehlgeschlagen: {e}"))
}

fn decode_zip_entry<P: BmaParser<Item = Value>>(bytes: &[u8], name: &str) -> Result<Value, String> {
    if let Ok(val) = P::decode_item(bytes) {
        return Ok(val);
    }
    serde_json::from_slice(bytes)
        .map_err(|e| format!("Fehler beim Parsen von {name}: {e}"))
}

#[tauri::command]
pub fn export_bar_zip(app: AppHandle, request: BarZipExportRequest) -> Result<(), String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let target_path = PathBuf::from(&request.zip_path);
    if let Some(parent) = target_path.parent() {
        ensure_dir(parent)?;
    }

    // Sicherstellen, dass die .bmab-Datei auch im App-Verzeichnis aktuell ist
    BmabParser::save_item(&base_dir, &request.bar)?;

    let file = fs::File::create(&target_path)
        .map_err(|e| format!("ZIP-Datei konnte nicht erstellt werden: {e}"))?;
    let mut writer = zip::ZipWriter::new(file);
    let options = zip::write::SimpleFileOptions::default()
        .compression_method(zip::CompressionMethod::Deflated);

    write_zip_item::<BmabParser>(&mut writer, options, &request.bar)?;
    for d in &request.drinks {
        write_zip_item::<BmadParser>(&mut writer, options, d)?;
    }
    for i in &request.ingredients {
        write_zip_item::<BmaiParser>(&mut writer, options, i)?;
    }
    for g in &request.glasses {
        write_zip_item::<BmagParser>(&mut writer, options, g)?;
    }
    for e in &request.equipment {
        write_zip_item::<BmaeParser>(&mut writer, options, e)?;
    }

    writer
        .finish()
        .map_err(|e| format!("ZIP-Archiv konnte nicht abgeschlossen werden: {e}"))?;
    Ok(())
}

fn safe_zip_subdir_and_ext(name: &str) -> Option<(&'static str, &'static str)> {
    let normalized = name.replace('\\', "/");
    let parts: Vec<&str> = normalized.split('/').filter(|p| !p.is_empty()).collect();
    if parts.len() != 2 {
        return None;
    }
    match parts[0] {
        "bars" if parts[1].to_ascii_lowercase().ends_with(".bmab") => Some(("bars", "bmab")),
        "drinks" if parts[1].to_ascii_lowercase().ends_with(".bmad") => Some(("drinks", "bmad")),
        "ingredients" if parts[1].to_ascii_lowercase().ends_with(".bmai") => Some(("ingredients", "bmai")),
        "glasses" if parts[1].to_ascii_lowercase().ends_with(".bmag") => Some(("glasses", "bmag")),
        "equipment" if parts[1].to_ascii_lowercase().ends_with(".bmae") => Some(("equipment", "bmae")),
        _ => None,
    }
}

#[tauri::command]
pub fn import_bar_zip(app: AppHandle, zip_path: String) -> Result<BarZipImportResult, String> {
    let base_dir = crate::storage::get_app_data_dir(&app)?;
    let file = fs::File::open(&zip_path)
        .map_err(|e| format!("ZIP-Datei konnte nicht geöffnet werden: {e}"))?;
    let mut archive = zip::ZipArchive::new(file)
        .map_err(|e| format!("Ungültiges ZIP-Archiv: {e}"))?;

    let mut bars = Vec::new();
    let mut drinks = Vec::new();
    let mut ingredients = Vec::new();
    let mut glasses = Vec::new();
    let mut equipment = Vec::new();

    for i in 0..archive.len() {
        let mut entry = archive
            .by_index(i)
            .map_err(|e| format!("ZIP-Eintrag {i} fehlerhaft: {e}"))?;
        if entry.is_dir() {
            continue;
        }
        let name = entry
            .name()
            .map_err(|e| format!("ZIP-Dateiname konnte nicht gelesen werden: {e}"))?
            .into_owned();
        if name.contains("..") {
            return Err(format!("Unsicherer ZIP-Pfad abgelehnt: {name}"));
        }
        let Some((subdir, _)) = safe_zip_subdir_and_ext(&name) else {
            continue;
        };

        let mut raw = Vec::new();
        std::io::Read::read_to_end(&mut entry, &mut raw)
            .map_err(|e| format!("Fehler beim Lesen von {name}: {e}"))?;

        let value = match subdir {
            "bars" => decode_zip_entry::<BmabParser>(&raw, &name)?,
            "drinks" => decode_zip_entry::<BmadParser>(&raw, &name)?,
            "ingredients" => decode_zip_entry::<BmaiParser>(&raw, &name)?,
            "glasses" => decode_zip_entry::<BmagParser>(&raw, &name)?,
            "equipment" => decode_zip_entry::<BmaeParser>(&raw, &name)?,
            _ => continue,
        };

        match subdir {
            "bars" => bars.push(value),
            "drinks" => drinks.push(value),
            "ingredients" => ingredients.push(value),
            "glasses" => glasses.push(value),
            "equipment" => equipment.push(value),
            _ => {}
        }
    }

    let bar = bars
        .into_iter()
        .next()
        .ok_or_else(|| "Keine .bmab-Bar im ZIP-Archiv gefunden.".to_string())?;

    // Bar im lokalen bars/-Verzeichnis speichern
    BmabParser::save_item(&base_dir, &bar)?;

    Ok(BarZipImportResult {
        bar,
        drinks,
        ingredients,
        glasses,
        equipment,
    })
}