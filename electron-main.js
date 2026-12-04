const { app, BrowserWindow, Menu, dialog } = require("electron");
const path = require("node:path");
const { startServer } = require("./server");

function createWindow(baseUrl) {
  const window = new BrowserWindow({
    width: 1440, height: 940, minWidth: 800, minHeight: 620,
    title: "RYO · Soporte", backgroundColor: "#f7f8fb",
    icon: path.join(__dirname, "assets", "ryo-favicon.ico"),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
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
  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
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
