const { app, BrowserWindow, Menu, dialog, Notification, ipcMain, shell } = require("electron");
const path = require("node:path");
const { startServer } = require("./server");
const appId = "com.ryo.support";
const appIcon = app.isPackaged ? path.join(process.resourcesPath, "ryo-favicon.ico") : path.join(__dirname, "assets", "ryo-favicon.ico");

function createWindow(baseUrl) {
	const window = new BrowserWindow({
		width: 1440, height: 940, minWidth: 800, minHeight: 620,
		titleBarStyle: "hidden",
		titleBarOverlay: { color: "#f7f8fb", symbolColor: "#536079", height: 36 },
		title: "RYO · Soporte", backgroundColor: "#f7f8fb",
		icon: appIcon,
		webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, "electron-preload.js") },
	});
	window.webContents.on("did-finish-load", () => {
        window.webContents.insertCSS(`
            body { padding-top: 36px !important; }
            body::before { content: 'RYO'; position: fixed; inset: 0 0 auto; height: 36px; box-sizing: border-box; padding: 9px 16px 9px 39px; background: #f7f8fb url('/assets/img/onlyLogoIcon.png') no-repeat 12px center / 20px 20px; color: #536079; font: 600 12px sans-serif; z-index: 9999; -webkit-app-region: drag; }
            .sidebar { inset: 36px auto 0 0 !important; height: auto !important; }
            .overlay { top: 36px !important; }
            .ticket-fullscreen { inset: 2vh 2vw !important; }
            .main-area { padding-top: 72px; }
            .topbar { position: fixed !important; top: 36px !important; left: 260px; right: 0; z-index: 40; }
            .main-area.collapsed .topbar { left: 78px; }
            body[data-page=chat] .page-content { height: calc(100dvh - 120px); }
            @media (max-width: 1120px) { .topbar { left: 230px; } }
            @media (max-width: 760px) { .sidebar, .sidebar.collapsed { inset: auto 0 0 0 !important; height: 66px !important; } .main-area { padding-top: 58px; } .topbar, .main-area.collapsed .topbar { left: 0; } body[data-page=chat] .page-content { height: calc(100dvh - 172px); } }
        `);
    });
	if (process.platform === "win32") window.setAppDetails({ appId, appIconPath: appIcon, relaunchCommand: app.isPackaged ? process.execPath : `"${process.execPath}" "${__dirname}"`, relaunchDisplayName: "RYO" });
	window.loadURL(baseUrl);
}

let localServer;
if (!app.requestSingleInstanceLock()) {
	app.quit();
} else {
	app.on("second-instance", () => {
		const window = BrowserWindow.getAllWindows()[0];
		if (window) { if (window.isMinimized()) window.restore(); window.focus(); }
	});
	app.setName("RYO");
	if (process.platform === "win32") {
		app.setAppUserModelId(appId);
		app.setToastActivatorCLSID("{3F57CE0C-EA89-42BC-94D9-163BD563B96A}");
	}
	app.whenReady().then(async () => {
        if (process.platform === "win32") {
            const shortcut = path.join(app.getPath("appData"), "Microsoft", "Windows", "Start Menu", "Programs", "RYO.lnk");
            const shortcutCreated = shell.writeShortcutLink(shortcut, "create", {
                target: process.execPath, args: app.isPackaged ? "" : `"${__dirname}"`, cwd: app.isPackaged ? path.dirname(process.execPath) : __dirname,
                description: "RYO · Gestión de incidencias", icon: appIcon, iconIndex: 0,
                appUserModelId: appId, toastActivatorClsid: app.toastActivatorCLSID
            });
            if (!shortcutCreated) console.warn("RYO: no se pudo registrar el acceso directo para las notificaciones.");
        }
		Menu.setApplicationMenu(null);
        ipcMain.handle("ryo:notify", (event, payload) => {
            if (!Notification.isSupported() || !event.sender.getURL().startsWith("http://127.0.0.1:4174/")) return false;
            const title = String(payload?.title || "RYO").slice(0, 100);
            const body = String(payload?.body || "").slice(0, 300);
            const notice = new Notification({ title, body, icon: appIcon });
            notice.on("click", () => { const win = BrowserWindow.fromWebContents(event.sender); if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
            notice.show();
            return true;
        });
		try {
			// A stable origin keeps localStorage available after restarting Electron.
			localServer = await startServer(4174);
			createWindow(localServer.url);
			app.on("activate", () => {
				if (BrowserWindow.getAllWindows().length === 0) createWindow(localServer.url);
			});
		} catch (error) {
			dialog.showErrorBox("No se puede iniciar RYO", `Comprueba que el puerto local 4174 esté libre.\n${error.message}`);
			app.quit();
		}
	});
	app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
	app.on("before-quit", () => localServer?.server.close());
}
