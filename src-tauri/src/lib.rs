use base64::{engine::general_purpose::STANDARD as BASE64, Engine as _};
use minisign_verify::{PublicKey, Signature};
use serde_json::{json, Value};
use std::{collections::HashSet, fs::{self, File, OpenOptions}, io::{BufRead, BufReader, Read, Seek, SeekFrom, Write}, path::{Component, Path, PathBuf}, process::{Command, Stdio}, sync::Mutex};
use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_updater::UpdaterExt;
use zip::ZipArchive;
#[cfg(windows)]
use std::os::windows::process::CommandExt;

const PORTABLE_UPDATE_PUBKEY: &str = "untrusted comment: minisign public key: F6592C13C522615B\nRWRbYSLFEyxZ9vjiaF+XctPjIwtSoWtemktGXk17YyZemo2TFjSri1jX";
const PORTABLE_UPDATE_HELPER: &str = include_str!("../resources/portable-updater.ps1");

#[derive(Clone)]
struct PreparedPortableUpdate {
    version: String,
    archive_path: PathBuf,
    signature_path: PathBuf,
    update_root: PathBuf,
    staged_dir: PathBuf,
}

#[derive(Default)]
struct PortableUpdateState(Mutex<Option<PreparedPortableUpdate>>);

fn resource_file(app: &AppHandle, name: &str) -> PathBuf {
    let packaged = app.path().resource_dir().unwrap_or_default().join("resources").join(name);
    #[cfg(target_os = "linux")]
    if let Some(local) = std::env::current_exe().ok()
        .and_then(|exe| exe.parent().map(|dir| dir.join("resources").join(name)))
        .filter(|file| file.is_file())
    {
        return local;
    }
    if packaged.exists() { return packaged; }
    #[cfg(debug_assertions)]
    { PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("resources").join(name) }
    #[cfg(not(debug_assertions))]
    { packaged }
}

#[tauri::command]
async fn bridge(app: AppHandle, action: String, payload: Value) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || bridge_blocking(app, action, payload))
        .await.map_err(|e| e.to_string())?
}

fn bridge_blocking(app: AppHandle, action: String, payload: Value) -> Result<Value, String> {
    let data = app.path().app_data_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&data).map_err(|e| e.to_string())?;
    // Both platforms use the runtime shipped in `resources/`, so the Linux
    // build is self-contained and does not depend on a system-wide Node.js.
    let node_name = if cfg!(windows) { "node.exe" } else { "node" };
    let node = resource_file(&app, node_name);
    let service = resource_file(&app, "node-service.cjs");
    let request = json!({"action": action, "payload": payload, "userData": data});
    let mut command = Command::new(node);
    #[cfg(windows)]
    command.creation_flags(0x08000000);
    let mut child = command.arg("--max-old-space-size=128").arg(service).stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::null()).spawn().map_err(|e| format!("Could not start the bundled Node runtime: {e}"))?;
    child.stdin.take().ok_or("Node input pipe unavailable")?.write_all(request.to_string().as_bytes()).map_err(|e| e.to_string())?;
    let stdout = child.stdout.take().ok_or("Node output pipe unavailable")?;
    let mut result = None;
    for line in BufReader::new(stdout).lines() {
        let line = line.map_err(|e| e.to_string())?;
        let message: Value = serde_json::from_str(&line).map_err(|e| format!("Invalid response from game service: {e}"))?;
        if let Some(event) = message.get("__event").and_then(Value::as_str) {
            let _ = app.emit(event, message.get("payload").cloned().unwrap_or(Value::Null));
        } else { result = Some(message); }
    }
    let status = child.wait().map_err(|e| e.to_string())?;
    if !status.success() { return Err(format!("Game service exited with {status}")); }
    let response = result.ok_or("Game service returned no response")?;
    if let Some(error) = response.get("error").and_then(Value::as_str) { return Err(error.to_string()); }
    Ok(response.get("value").cloned().unwrap_or(Value::Null))
}

#[tauri::command]
fn minimize_app(app: AppHandle) -> Result<(), String> {
    let window = app.get_webview_window("main").ok_or("Main window is unavailable")?;
    window.minimize().map_err(|e| e.to_string())
}

#[tauri::command]
fn app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[tauri::command]
fn set_autostart(app: AppHandle, enabled: bool) -> Result<bool, String> {
    #[cfg(windows)]
    {
        let exe = std::env::current_exe().map_err(|error| error.to_string())?;
        let run_key = r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run";
        let output = if enabled {
            let command_value = format!("\"{}\"", exe.display());
            let mut command = Command::new("reg.exe");
            command.arg("add").arg(run_key).arg("/v").arg("UmbrellaLib").arg("/t").arg("REG_SZ").arg("/d").arg(&command_value).arg("/f");
            command.creation_flags(0x08000000);
            command.output().map_err(|error| format!("Could not enable startup: {error}"))?
        } else {
            let mut command = Command::new("reg.exe");
            command.args(["delete", run_key, "/v", "UmbrellaLib", "/f"]);
            command.creation_flags(0x08000000);
            command.output().map_err(|error| format!("Could not update startup: {error}"))?
        };
        if !output.status.success() {
            let detail = format!("{}{}", String::from_utf8_lossy(&output.stderr), String::from_utf8_lossy(&output.stdout)).trim().to_string();
            let missing_value = !enabled && detail.to_lowercase().contains("unable to find");
            if !missing_value {
                return Err(if detail.is_empty() { "Windows could not update the startup setting.".into() } else { detail });
            }
        }
        let saved = bridge_blocking(app, "settings:auto-start".into(), json!({"enabled": enabled}))?;
        return Ok(saved.as_bool().unwrap_or(enabled));
    }
    #[cfg(not(windows))]
    {
        // Freedesktop autostart: a .desktop entry in the user's XDG config
        // folder, equivalent to the Windows Run registry key used above.
        let config_home = std::env::var("XDG_CONFIG_HOME")
            .map(PathBuf::from)
            .unwrap_or_else(|_| PathBuf::from(std::env::var("HOME").unwrap_or_default()).join(".config"));
        let autostart_dir = config_home.join("autostart");
        let entry = autostart_dir.join("UmbrellaLib.desktop");
        if enabled {
            let exe = std::env::current_exe().map_err(|error| error.to_string())?;
            fs::create_dir_all(&autostart_dir).map_err(|error| format!("Could not create the autostart folder: {error}"))?;
            let content = format!(
                "[Desktop Entry]\nType=Application\nName=UmbrellaLib\nComment=Game library launcher\nExec=\"{}\"\nIcon=umbrellalib-tauri\nTerminal=false\nNoDisplay=false\nCategories=Game;\n",
                exe.display()
            );
            fs::write(&entry, content).map_err(|error| format!("Could not enable startup: {error}"))?;
        } else if entry.exists() {
            fs::remove_file(&entry).map_err(|error| format!("Could not disable startup: {error}"))?;
        }
        let saved = bridge_blocking(app, "settings:auto-start".into(), json!({"enabled": enabled}))?;
        Ok(saved.as_bool().unwrap_or(enabled))
    }
}

fn portable_marker_exists() -> bool {
    std::env::current_exe().ok().and_then(|exe| exe.parent().map(|dir| dir.join("portable.flag").exists())).unwrap_or(false)
}

fn emit_update_progress(app: &AppHandle, payload: Value) {
    let _ = app.emit("update:progress", payload);
}

fn is_uuid(value: &str) -> bool {
    value.len() == 36 && value.chars().enumerate().all(|(i, c)| {
        if [8, 13, 18, 23].contains(&i) { c == '-' } else { c.is_ascii_hexdigit() }
    })
}

fn validate_update_root(root: &Path) -> Result<PathBuf, String> {
    let expected_parent = std::env::temp_dir().join("UmbrellaLib-updates");
    fs::create_dir_all(&expected_parent).map_err(|e| format!("Could not prepare update staging: {e}"))?;
    let parent = expected_parent.canonicalize().map_err(|e| format!("Could not resolve update staging: {e}"))?;
    let root = root.canonicalize().map_err(|e| format!("Could not resolve downloaded update staging: {e}"))?;
    if root.parent() != Some(parent.as_path()) || !root.file_name().and_then(|name| name.to_str()).is_some_and(is_uuid) {
        return Err("The downloaded update staging path is invalid.".into());
    }
    Ok(root)
}

fn validate_staged_file(root: &Path, path: &Path, expected_name: &str) -> Result<PathBuf, String> {
    let file = path.canonicalize().map_err(|e| format!("Downloaded update file is missing: {e}"))?;
    if file.parent() != Some(root) || file.file_name().and_then(|name| name.to_str()) != Some(expected_name) || !file.is_file() {
        return Err("The downloaded update path is outside the verified temporary staging folder.".into());
    }
    Ok(file)
}

fn verify_portable_signature(archive_file: &mut File, signature_path: &Path, version: &str) -> Result<(), String> {
    let signature_bytes = fs::read(signature_path).map_err(|e| format!("Could not read the portable update signature: {e}"))?;
    if signature_bytes.is_empty() || signature_bytes.len() > 8192 {
        return Err("The portable update signature file has an invalid size.".into());
    }
    let wrapped = std::str::from_utf8(&signature_bytes).map_err(|_| "The portable update signature is not valid text.")?.trim();
    let signature_text = match BASE64.decode(wrapped) {
        Ok(decoded) => String::from_utf8(decoded).map_err(|_| "The portable update signature encoding is invalid.")?,
        Err(_) => wrapped.to_string(),
    };
    let signature = Signature::decode(&signature_text).map_err(|e| format!("The portable update signature could not be decoded: {e}"))?;
    let expected_version = format!("version:{version}");
    if !signature.trusted_comment().split('\t').any(|field| field == expected_version) {
        return Err("The portable update signature is not bound to the announced version.".into());
    }
    let public_key = PublicKey::decode(PORTABLE_UPDATE_PUBKEY).map_err(|e| format!("The built-in update public key is invalid: {e}"))?;
    let mut verifier = public_key.verify_stream(&signature).map_err(|e| format!("The portable update signature is not valid: {e}"))?;
    let mut buffer = [0u8; 64 * 1024];
    loop {
        let count = archive_file.read(&mut buffer).map_err(|e| format!("Could not read the portable ZIP: {e}"))?;
        if count == 0 { break; }
        verifier.update(&buffer[..count]);
    }
    verifier.finalize().map_err(|_| "The portable ZIP failed signature verification. The downloaded file was not changed or run.".to_string())?;
    archive_file.seek(SeekFrom::Start(0)).map_err(|e| format!("Could not rewind the verified portable ZIP: {e}"))?;
    Ok(())
}

fn safe_zip_relative_path(name: &str, is_dir: bool) -> Result<PathBuf, String> {
    if name.is_empty() || name.starts_with(['/', '\\']) || name.contains(['\\', ':']) || name.chars().any(char::is_control) {
        return Err("The signed update contains an unsafe file path.".into());
    }
    let clean = if is_dir { name.strip_suffix('/').unwrap_or(name) } else { name };
    if clean.is_empty() { return Err("The signed update contains an empty file path.".into()); }
    let parts: Vec<&str> = clean.split('/').collect();
    if parts.iter().any(|part| part.is_empty() || *part == "." || *part == "..") {
        return Err("The signed update contains a path traversal entry.".into());
    }
    for part in &parts {
        if part.ends_with(['.', ' ']) {
            return Err("The signed update contains a Windows-normalized path.".into());
        }
        let device = part.split('.').next().unwrap_or("").to_ascii_uppercase();
        if matches!(device.as_str(), "CON" | "PRN" | "AUX" | "NUL")
            || ["COM", "LPT"].iter().any(|prefix| device.strip_prefix(prefix).is_some_and(|suffix| matches!(suffix, "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"))) {
            return Err("The signed update contains a reserved Windows device path.".into());
        }
    }
    let resource_path = parts.first() == Some(&"resources");
    let allowed_root_file = parts.len() == 1 && matches!(parts[0], "UmbrellaLib.exe" | "portable.flag" | "README.txt");
    if !resource_path && !allowed_root_file { return Err("The signed update contains an unexpected top-level file.".into()); }
    if resource_path && parts.len() == 1 && !is_dir { return Err("The signed update contains an invalid resources entry.".into()); }
    if allowed_root_file && is_dir { return Err("The signed update marks a required root file as a directory.".into()); }
    let mut relative = PathBuf::new();
    for part in parts { relative.push(part); }
    if !relative.components().all(|component| matches!(component, Component::Normal(_))) {
        return Err("The signed update contains an unsafe path component.".into());
    }
    Ok(relative)
}

fn extract_portable_archive(file: File, staged_dir: &Path) -> Result<(), String> {
    const MAX_ENTRIES: usize = 25000;
    const MAX_EXPANDED_BYTES: u64 = 1_500_000_000;
    const REQUIRED_FILES: [&str; 7] = [
        "UmbrellaLib.exe", "portable.flag", "README.txt", "resources/node.exe",
        "resources/node-service.cjs", "resources/scanner.cjs", "resources/node_modules/sharp/package.json",
    ];
    let archive_size = file.metadata().map_err(|e| format!("Could not inspect the portable ZIP: {e}"))?.len();
    if archive_size < 1024 || archive_size > 300_000_000 { return Err("The portable ZIP size is outside the expected range.".into()); }

    let mut archive = ZipArchive::new(file).map_err(|e| format!("The downloaded update is not a readable ZIP archive: {e}"))?;
    if archive.len() == 0 || archive.len() > MAX_ENTRIES { return Err("The portable ZIP contains an invalid number of entries.".into()); }
    let mut names = HashSet::new();
    let mut files = HashSet::new();
    let mut expanded_bytes = 0u64;
    for index in 0..archive.len() {
        let entry = archive.by_index(index).map_err(|e| format!("Could not inspect a portable ZIP entry: {e}"))?;
        let name = entry.name().map_err(|e| format!("Could not read a portable ZIP path: {e}"))?.into_owned();
        let relative = safe_zip_relative_path(&name, entry.is_dir())?;
        if entry.enclosed_name().is_none() || entry.is_symlink() || entry.encrypted() {
            return Err("The portable ZIP contains an unsafe, linked, or encrypted entry.".into());
        }
        let normalized = relative.to_string_lossy().to_lowercase();
        if !names.insert(normalized.clone()) { return Err("The portable ZIP contains duplicate paths.".into()); }
        if !entry.is_dir() {
            expanded_bytes = expanded_bytes.checked_add(entry.size()).ok_or("The portable ZIP is too large.")?;
            files.insert(normalized);
        }
        if expanded_bytes > MAX_EXPANDED_BYTES { return Err("The portable ZIP expands beyond the allowed size.".into()); }
    }
    for required in REQUIRED_FILES {
        if !files.contains(&required.to_lowercase()) { return Err(format!("The portable ZIP is missing required file: {required}")); }
    }
    if !files.iter().any(|name| name.starts_with("resources/node_modules/@img/sharp-win32-x64/") && name.ends_with(".node")) {
        return Err("The portable ZIP is missing the Windows artwork runtime.".into());
    }

    fs::create_dir(staged_dir).map_err(|e| format!("Could not create a clean staging directory: {e}"))?;
    let extraction = (|| -> Result<(), String> {
        for index in 0..archive.len() {
            let entry = archive.by_index(index).map_err(|e| format!("Could not read a portable ZIP entry: {e}"))?;
            let name = entry.name().map_err(|e| format!("Could not read a portable ZIP path: {e}"))?;
            let relative = safe_zip_relative_path(name.as_ref(), entry.is_dir())?;
            let destination = staged_dir.join(relative);
            if entry.is_dir() {
                fs::create_dir_all(&destination).map_err(|e| format!("Could not stage update resources: {e}"))?;
            } else {
                let parent = destination.parent().ok_or("A staged update path has no parent folder.")?;
                fs::create_dir_all(parent).map_err(|e| format!("Could not create an update resource folder: {e}"))?;
                let mut output = OpenOptions::new().write(true).create_new(true).open(&destination)
                    .map_err(|e| format!("Could not write a staged update file: {e}"))?;
                let expected_size = entry.size();
                let copied = std::io::copy(&mut entry.take(expected_size.saturating_add(1)), &mut output)
                    .map_err(|e| format!("Could not extract a staged update file: {e}"))?;
                if copied != expected_size { return Err("The portable ZIP entry size did not match its signed metadata.".into()); }
                output.flush().map_err(|e| format!("Could not finish a staged update file: {e}"))?;
            }
        }
        Ok(())
    })();
    if let Err(error) = extraction {
        let _ = fs::remove_dir_all(staged_dir);
        return Err(error);
    }
    for required in REQUIRED_FILES {
        let path = staged_dir.join(required.replace('/', std::path::MAIN_SEPARATOR_STR));
        if !path.is_file() { let _ = fs::remove_dir_all(staged_dir); return Err(format!("The staged portable update is missing {required}.")); }
    }
    Ok(())
}

fn stage_portable_update(app: &AppHandle, version: &str, download: &Value) -> Result<PreparedPortableUpdate, String> {
    if download.get("version").and_then(Value::as_str) != Some(version) { return Err("The downloaded update version did not match the requested version.".into()); }
    let update_root_raw = download.get("updateRoot").and_then(Value::as_str).ok_or("The update staging folder was not returned.")?;
    let archive_raw = download.get("archivePath").and_then(Value::as_str).ok_or("The portable ZIP path was not returned.")?;
    let signature_raw = download.get("signaturePath").and_then(Value::as_str).ok_or("The portable ZIP signature path was not returned.")?;
    let update_root = validate_update_root(Path::new(update_root_raw))?;
    let archive_name = format!("UmbrellaLib-v{version}.zip");
    let archive_path = validate_staged_file(&update_root, Path::new(archive_raw), &format!("{archive_name}.download"))?;
    let signature_path = validate_staged_file(&update_root, Path::new(signature_raw), &format!("{archive_name}.sig.download"))?;
    emit_update_progress(app, json!({"stage":"verifying","loaded":0,"total":0,"message":"Verifying the portable update signature…"}));
    let mut archive_file = File::open(&archive_path).map_err(|e| format!("Could not open the downloaded portable ZIP: {e}"))?;
    verify_portable_signature(&mut archive_file, &signature_path, version)?;
    emit_update_progress(app, json!({"stage":"extracting","loaded":0,"total":0,"message":"Checking files and preparing a safe staging copy…"}));
    let staged_dir = update_root.join("staged");
    extract_portable_archive(archive_file, &staged_dir)?;
    Ok(PreparedPortableUpdate { version: version.to_string(), archive_path, signature_path, update_root, staged_dir })
}

async fn prepare_portable_update_inner(app: AppHandle, version: String) -> Result<Value, String> {
    if !portable_marker_exists() { return Err("Automatic portable installation is available only when UmbrellaLib is running from a portable folder.".into()); }
    let ready = {
        let state = app.state::<PortableUpdateState>();
        state.0.lock().map_err(|_| "The update state is unavailable.".to_string())?
            .as_ref().filter(|prepared| prepared.version == version && prepared.staged_dir.join("UmbrellaLib.exe").is_file()).cloned()
    };
    if let Some(prepared) = ready {
        return Ok(json!({"portable":true,"prepared":true,"signatureVerified":true,"version":version,"staging":prepared.update_root.to_string_lossy()}));
    }
    let requested_version = version.clone();
    let download_app = app.clone();
    let download = tauri::async_runtime::spawn_blocking(move || bridge_blocking(download_app, "updater:download-portable".into(), json!({"version": requested_version})))
        .await.map_err(|e| e.to_string())??;
    let prepare_app = app.clone();
    let target_version = version.clone();
    let prepared = tauri::async_runtime::spawn_blocking(move || stage_portable_update(&prepare_app, &target_version, &download))
        .await.map_err(|e| e.to_string())??;
    let path = prepared.update_root.to_string_lossy().into_owned();
    let state = app.state::<PortableUpdateState>();
    let previous = state.0.lock().map_err(|_| "The update state is unavailable.".to_string())?.replace(prepared);
    if let Some(previous) = previous { let _ = fs::remove_dir_all(previous.update_root); }
    emit_update_progress(&app, json!({"stage":"ready","loaded":1,"total":1,"message":"Signature verified. The update is ready to apply."}));
    Ok(json!({"portable":true,"prepared":true,"signatureVerified":true,"version":version,"staging":path}))
}

#[tauri::command]
async fn prepare_portable_update(app: AppHandle, version: String) -> Result<Value, String> {
    prepare_portable_update_inner(app, version).await
}

#[tauri::command]
fn apply_portable_update(app: AppHandle, state: tauri::State<'_, PortableUpdateState>) -> Result<(), String> {
    let prepared = state.0.lock().map_err(|_| "The update state is unavailable.".to_string())?.clone()
        .ok_or("There is no verified portable update ready to apply.")?;
    let current_exe = std::env::current_exe().map_err(|e| format!("Could not locate UmbrellaLib.exe: {e}"))?;
    let install_dir = current_exe.parent().ok_or("The portable installation folder is unavailable.")?;
    if !install_dir.join("portable.flag").is_file() { return Err("The current application is not running from a portable folder.".into()); }
    let helper = prepared.update_root.join("apply-update.ps1");
    fs::write(&helper, PORTABLE_UPDATE_HELPER).map_err(|e| format!("Could not prepare the update helper: {e}"))?;
    #[cfg(windows)]
    {
        let mut command = Command::new("powershell.exe");
        command.args(["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File"])
            .arg(&helper).arg("-ParentPid").arg(std::process::id().to_string())
            .arg("-InstallDir").arg(install_dir).arg("-StagedDir").arg(&prepared.staged_dir)
            .arg("-UpdateRoot").arg(&prepared.update_root).arg("-ArchivePath").arg(&prepared.archive_path)
            .arg("-SignaturePath").arg(&prepared.signature_path).arg("-Version").arg(&prepared.version);
        command.creation_flags(0x08000000);
        command.spawn().map_err(|e| format!("Could not start the portable update helper: {e}"))?;
        *state.0.lock().map_err(|_| "The update state is unavailable.".to_string())? = None;
        app.exit(0);
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = (app, prepared, helper);
        Err("Automatic portable updates are supported on Windows only.".into())
    }
}

async fn check_installer_release(app: AppHandle) -> Result<Value, String> {
    let fallback_app = app;
    let mut fallback = tauri::async_runtime::spawn_blocking(move || bridge_blocking(fallback_app, "updater:check-installer".into(), json!({"currentVersion": env!("CARGO_PKG_VERSION")})))
        .await.map_err(|e| e.to_string())??;
    if let Some(fields) = fallback.as_object_mut() {
        fields.insert("installerFallback".into(), Value::Bool(true));
    }
    Ok(fallback)
}

#[tauri::command]
async fn check_for_updates(app: AppHandle) -> Result<Value, String> {
    if portable_marker_exists() {
        return tauri::async_runtime::spawn_blocking(move || bridge_blocking(app, "updater:check-portable".into(), json!({"currentVersion": env!("CARGO_PKG_VERSION")})))
            .await.map_err(|e| e.to_string())?;
    }
    let updater = match app.updater() {
        Ok(updater) => updater,
        Err(error) => return check_installer_release(app).await.map_err(|fallback| format!("The signed updater could not be initialized ({error}); the GitHub release check also failed ({fallback}).")),
    };
    match updater.check().await {
        Err(error) => check_installer_release(app).await.map_err(|fallback| format!("The signed updater could not be checked ({error}); the GitHub release check also failed ({fallback}).")),
        Ok(Some(update)) => Ok(json!({"available": true, "version": update.version, "notes": update.body.unwrap_or_default()})),
        Ok(None) => Ok(json!({"available": false, "portable": false})),
    }
}

#[tauri::command]
async fn install_update(app: AppHandle, version: String) -> Result<Value, String> {
    if portable_marker_exists() {
        return Err("Use the portable update preparation flow for this installation.".into());
    }
    let updater = app.updater().map_err(|e| format!("The signed updater is unavailable: {e}"))?;
    let update = updater.check().await.map_err(|e| format!("The signed update could not be checked: {e}"))?
        .ok_or("There is no signed update available. Check for updates again.")?;
    if update.version != version {
        return Err("A different update is now available. Check for updates again before installing.".into());
    }
    let mut downloaded = 0u64;
    let update_app = app.clone();
    update.download_and_install(|chunk_length, content_length| {
        downloaded = downloaded.saturating_add(chunk_length as u64);
        emit_update_progress(&update_app, json!({"stage":"download","loaded":downloaded,"total":content_length.unwrap_or(0),"message":"Downloading the signed installer update…"}));
    }, || {
        emit_update_progress(&app, json!({"stage":"verifying","loaded":0,"total":0,"message":"Verifying and installing the signed update…"}));
    }).await.map_err(|e| format!("The signed update could not be installed: {e}"))?;
    emit_update_progress(&app, json!({"stage":"ready","loaded":1,"total":1,"message":"Update installed. Restarting UmbrellaLib…"}));
    app.restart();
}

#[tauri::command]
fn pick_file(kind: String) -> Option<String> {
    let mut dialog = rfd::FileDialog::new();
    if kind == "image" {
        dialog = dialog.add_filter("Images", &["jpg", "jpeg", "png", "webp"]);
    } else {
        #[cfg(windows)]
        { dialog = dialog.add_filter("Executable", &["exe"]); }
        // Linux games and emulators are usually extensionless ELF binaries or
        // shell scripts, so do not restrict the dialog to a single extension.
    }
    dialog.pick_file().map(|p| p.to_string_lossy().into_owned())
}

#[tauri::command]
fn pick_folder() -> Option<String> {
    rfd::FileDialog::new().pick_folder().map(|p| p.to_string_lossy().into_owned())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(PortableUpdateState::default())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![bridge, pick_file, pick_folder, minimize_app, app_version, set_autostart, check_for_updates, install_update, prepare_portable_update, apply_portable_update])
        .run(tauri::generate_context!())
        .expect("error while running UmbrellaLib");
}
