const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld("api", {
  ping: () => "Hello from Electron preload!"
});
