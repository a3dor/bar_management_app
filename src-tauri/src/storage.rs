use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

/// Hilfsfunktion, um den Pfad zur Speicherdatei zu generieren
fn get_storage_file(app: &AppHandle) -> Result<PathBuf, String> {
    // Gibt das OS-spezifische App-Data Verzeichnis zurück (Tauri v2)
    let mut path = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Fehler beim Abrufen des App-Data-Verzeichnisses: {}", e))?;

    // Verzeichnis erstellen, falls es noch nicht existiert
    if !path.exists() {
        fs::create_dir_all(&path)
            .map_err(|e| format!("Fehler beim Erstellen des Verzeichnisses: {}", e))?;
    }

    path.push("bar_book_data.json");
    Ok(path)
}

fn get_themes_file(app: &AppHandle) -> Result<PathBuf, String> {
    let mut path = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Fehler beim Abrufen des App-Data-Verzeichnisses: {}", e))?;

    if !path.exists() {
        fs::create_dir_all(&path)
            .map_err(|e| format!("Fehler beim Erstellen des Verzeichnisses: {}", e))?;
    }

    path.push("themes.json");
    Ok(path)
}

#[tauri::command]
pub fn load_themes(app: AppHandle) -> Result<String, String> {
    let path = get_themes_file(&app)?;
    if !path.exists() {
        return Ok("{}".to_string());
    }
    fs::read_to_string(&path)
        .map_err(|e| format!("Fehler beim Lesen von themes.json: {}", e))
}

#[tauri::command]
pub fn set_fullscreen(app: AppHandle, fullscreen: bool) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window
            .set_fullscreen(fullscreen)
            .map_err(|e| format!("Fehler beim Setzen des Vollbildmodus: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn quit_app(app: AppHandle) {
    app.exit(0);
}

#[tauri::command]
pub fn save_themes(app: AppHandle, themes_json: String) -> Result<(), String> {
    let path = get_themes_file(&app)?;
    fs::write(&path, themes_json)
        .map_err(|e| format!("Fehler beim Schreiben von themes.json: {}", e))
}

/// Tauri Command zum Speichern des gesamten App-States als JSON
#[tauri::command]
pub fn save_state(app: AppHandle, state_json: String) -> Result<(), String> {
    let file_path = get_storage_file(&app)?;
    fs::write(file_path, state_json)
        .map_err(|e| format!("Fehler beim Schreiben der Daten: {}", e))
}

/// Tauri Command zum Laden des JSON-States
#[tauri::command]
pub fn load_state(app: AppHandle) -> Result<String, String> {
    let file_path = get_storage_file(&app)?;

    if file_path.exists() {
        fs::read_to_string(file_path)
            .map_err(|e| format!("Fehler beim Lesen der Daten: {}", e))
    } else {
        // Falls noch keine Datei existiert, leeres JSON-Objekt zurückgeben
        Ok("{}".to_string())
    }
}