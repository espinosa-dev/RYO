const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("ryoDesktop", {
    notify: (title, body) => ipcRenderer.invoke("ryo:notify", { title, body })
});
