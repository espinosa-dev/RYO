"use strict";

const { statSync } = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const FIRST_RUN = "--squirrel-firstrun";
const REPOSITORY = "espinosa-dev/RYO";
const ORIGINAL_EXE = "RYO.exe";

function installedLayout({ app, platform, arch, execPath, exists = file => statSync(file, { throwIfNoEntry: false })?.isFile() }) {
    if (!app.isPackaged || platform !== "win32" || arch !== "x64") return null;
    const version = app.getVersion();
    if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) return null;
    const dir = path.win32.dirname(execPath);
    if (path.win32.basename(execPath).toLowerCase() !== ORIGINAL_EXE.toLowerCase() ||
        path.win32.basename(dir).toLowerCase() !== "app-" + version) return null;
    const updater = path.win32.join(dir, "..", "Update.exe");
    if (!exists(updater)) return null;

    return {
        version,
        updater,
        feedUrl: "https://update.electronjs.org/" + REPOSITORY + "/win32-x64/" + version,
        relaunchCommand: '"' + updater + '" --processStart ' + ORIGINAL_EXE
    };
}

function handleLifecycle({ app, installation, event, start = spawn, log = console }) {
    if (!installation) return false;
    const shortcutFlag = {
        "--squirrel-install": "--createShortcut",
        "--squirrel-updated": "--createShortcut",
        "--squirrel-uninstall": "--removeShortcut"
    }[event];
    if (event === "--squirrel-obsolete") {
        app.quit();
        return true;
    }
    if (!shortcutFlag) return false;

    const timer = setTimeout(() => app.quit(), 8000);
    const finish = () => { clearTimeout(timer); app.quit(); };
    try {
        const child = start(installation.updater, [shortcutFlag, ORIGINAL_EXE], { windowsHide: true, stdio: "ignore" });
        child.once("error", error => { log.warn("RYO: error gestionando accesos directos", error.message); finish(); });
        child.once("exit", finish);
    } catch (error) {
        log.warn("RYO: error gestionando accesos directos", error.message);
        finish();
    }
    return true;
}

function configureUpdates({ autoUpdater, app, dialog, installation, firstRun = false,
    getWindow = () => undefined, schedule = setTimeout, log = console }) {
    if (!installation) return false;
    let prompted = false;
    const warn = error => log.warn("RYO: no se pudo comprobar o preparar la actualización", error?.message || String(error));
    autoUpdater.on("error", warn);
    autoUpdater.once("update-downloaded", async () => {
        if (prompted) return;
        prompted = true;
        const window = getWindow();
        const options = {
            type: "info", title: "Actualización de RYO",
            message: "Hay una nueva versión de RYO lista para instalar.",
            detail: "Guarda lo que estés haciendo antes de reiniciar.",
            buttons: ["Actualizar y reiniciar", "Ahora no"], defaultId: 1, cancelId: 1, noLink: true
        };
        try {
            const result = window && !window.isDestroyed()
                ? await dialog.showMessageBox(window, options)
                : await dialog.showMessageBox(options);
            if (result.response === 0) autoUpdater.quitAndInstall();
        } catch (error) { warn(error); }
    });

    try {
        autoUpdater.setFeedURL({ url: installation.feedUrl });
    } catch (error) {
        warn(error);
        return false;
    }
    const timer = schedule(() => {
        try { autoUpdater.checkForUpdates(); } catch (error) { warn(error); }
    }, firstRun ? 12_000 : 3_000);
    timer?.unref?.();
    app.once("before-quit", () => clearTimeout(timer));
    return true;
}

module.exports = { FIRST_RUN, installedLayout, handleLifecycle, configureUpdates };
