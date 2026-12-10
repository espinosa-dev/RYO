const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("ryoDesktop", {
    notify: (title, body) => ipcRenderer.invoke("ryo:notify", { title, body }),
    setTheme: theme => { if (theme === "light" || theme === "dark") ipcRenderer.send("ryo:theme", theme); }
});
