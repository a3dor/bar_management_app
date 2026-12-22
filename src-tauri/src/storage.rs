use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};
use crate::parser;

/// Hilfsfunktion, um das App-Data-Verzeichnis (inkl. Unterordner) bereitzustellen
pub(crate) fn get_app_data_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Fehler beim Abrufen des App-Data-Verzeichnisses: {}", e))?;

    if !path.exists() {
        fs::create_dir_all(&path)
            .map_err(|e| format!("Fehler beim Erstellen des Verzeichnisses: {}", e))?;
    }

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
        // Im Fenstermodus eigene Theme-Titelleiste anzeigen, im Vollbildsystemmodus native Decorations nutzen
        let _ = window.set_decorations(!fullscreen);
        window
            .set_fullscreen(fullscreen)
            .map_err(|e| format!("Fehler beim Setzen des Vollbildmodus: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn is_fullscreen(app: AppHandle) -> Result<bool, String> {
    if let Some(window) = app.get_webview_window("main") {
        window
            .is_fullscreen()
            .map_err(|e| format!("Fehler beim Abfragen des Vollbildmodus: {}", e))
    } else {
        Ok(false)
    }
}

#[tauri::command]
pub fn start_window_drag(app: AppHandle) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window
            .start_dragging()
            .map_err(|e| format!("Fehler beim Verschieben des Fensters: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn minimize_window(app: AppHandle) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        window
            .minimize()
            .map_err(|e| format!("Fehler beim Minimieren des Fensters: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn toggle_maximize_window(app: AppHandle) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        let is_max = window
            .is_maximized()
            .map_err(|e| format!("Fehler beim Prüfen des Maximierungsstatus: {}", e))?;
        if is_max {
            window
                .unmaximize()
                .map_err(|e| format!("Fehler beim Wiederherstellen des Fensters: {}", e))?;
        } else {
            window
                .maximize()
                .map_err(|e| format!("Fehler beim Maximieren des Fensters: {}", e))?;
        }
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

/// Tauri Command zum Speichern des gesamten App-States über den Parser (.bmas + Sektionsdateien)
#[tauri::command]
pub fn save_state(app: AppHandle, state_json: String) -> Result<(), String> {
    crate::parser::save_state_split(app, state_json)
}

/// Tauri Command zum Laden des App-States aus App.bmas sowie drinks/*.bmad, ingredients/*.bmai, equipment/*.bmae, glasses/*.bmag, bars/*.bmab
#[tauri::command]
pub fn load_state(app: AppHandle) -> Result<String, String> {
    crate::parser::load_state_split(app)
}