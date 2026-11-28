#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[tauri::command]
fn app_identity() -> &'static str {
    "Hamdad Maps — Développé par HAKIBOU Hamdad"
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![app_identity])
        .run(tauri::generate_context!())
        .expect("error while running Hamdad Maps");
}
