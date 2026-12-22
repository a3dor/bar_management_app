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

#[tauri::command]
pub async fn save_pdf_with_dialog(
    app: tauri::AppHandle,
    default_file_name: String,
    pdf_base64: String,
) -> Result<Option<String>, String> {
    use base64::Engine;
    use tauri_plugin_dialog::DialogExt;

    let file_path = app
        .dialog()
        .file()
        .set_file_name(&default_file_name)
        .add_filter("PDF Document", &["pdf"])
        .blocking_save_file();

    let Some(path) = file_path else {
        return Ok(None);
    };

    let target = path.as_path().ok_or_else(|| "Ungültiger Pfad".to_string())?;
    let pdf_bytes = base64::engine::general_purpose::STANDARD
        .decode(pdf_base64.trim())
        .map_err(|e| format!("Ungültige PDF-Daten (Base64): {}", e))?;

    if !pdf_bytes.starts_with(b"%PDF-") {
        return Err("Die übergebenen Daten sind kein gültiges PDF.".to_string());
    }

    std::fs::write(target, pdf_bytes).map_err(|e| e.to_string())?;

    Ok(Some(target.to_string_lossy().to_string()))
}