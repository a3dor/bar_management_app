mod storage;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            storage::save_state,
            storage::load_state,
            storage::load_themes,
            storage::save_themes,
            storage::quit_app,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}