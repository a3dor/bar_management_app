use tauri::Manager;

mod storage;
mod calculator;
mod parser;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.set_fullscreen(true);
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            storage::save_state,
            storage::load_state,
            storage::load_themes,
            storage::save_themes,
            storage::set_fullscreen,
            storage::is_fullscreen,
            storage::start_window_drag,
            storage::minimize_window,
            storage::toggle_maximize_window,
            storage::quit_app,
            calculator::run_calculator,
            parser::export_bar_zip,
            parser::import_bar_zip
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}