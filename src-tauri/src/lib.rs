use rfd::FileDialog;
use std::fs;
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_http::init())
        // setup выполняется один раз перед стартом приложения.
        .setup(|app| {
            // База данных хранится в системной app-data папке приложения.
            let app_dir = app
                .path()
                .app_data_dir()
                .expect("Не удалось получить папку с данными");

            println!("Папка с данными приложения: {:?}", app_dir);

            Ok(())
        })
        .plugin(tauri_plugin_opener::init())
        // Единая точка экспорта backend-команд для frontend.
        .invoke_handler(tauri::generate_handler![])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
