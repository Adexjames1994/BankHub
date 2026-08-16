// // import { app, BrowserWindow } from "electron";
// // import path from "path";
// // import { fileURLToPath } from "url";

// // const __filename = fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // let mainWindow;

// // function createWindow() {
// //   mainWindow = new BrowserWindow({
// //     width: 1400,
// //     height: 900,
// //     minWidth: 1000,
// //     minHeight: 700,

// //     webPreferences: {
// //       preload: path.join(__dirname, "preload.js"),
// //       contextIsolation: true,
// //       nodeIntegration: false,
// //     },

// //     autoHideMenuBar: true,
// //   });

// //   if (process.env.NODE_ENV === "development") {
// //     mainWindow.loadURL("http://localhost:5173");
// //     mainWindow.webContents.openDevTools();
// //   } else {
// //     mainWindow.loadFile(
// //       path.join(__dirname, "../dist/index.html")
// //     );
// //   }
// // }

// // app.whenReady().then(() => {
// //   createWindow();

// //   app.on("activate", () => {
// //     if (BrowserWindow.getAllWindows().length === 0) {
// //       createWindow();
// //     }
// //   });
// // });

// // app.on("window-all-closed", () => {
// //   if (process.platform !== "darwin") {
// //     app.quit();
// //   }
// // });

// import { app, BrowserWindow } from "electron";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// let mainWindow;

// function createWindow() {
//   mainWindow = new BrowserWindow({
//     width: 1400,
//     height: 900,
//     minWidth: 1000,
//     minHeight: 700,

//     webPreferences: {
//       preload: path.join(__dirname, "preload.js"),
//       contextIsolation: true,
//       nodeIntegration: false,
//     },

//     autoHideMenuBar: true,
//   });

//   // Development
//   if (!app.isPackaged) {
//     mainWindow.loadURL("http://localhost:5173");
//   }

//   // Production
//   if (app.isPackaged) {
//     mainWindow.loadURL("https://bank-hub-iota.vercel.app/");
//   }
// }

// app.whenReady().then(() => {
//   createWindow();

//   app.on("activate", () => {
//     if (BrowserWindow.getAllWindows().length === 0) {
//       createWindow();
//     }
//   });
// });

// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") {
//     app.quit();
//   }
// });

import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use a clean, writable Electron data directory
const appDataPath = path.join(app.getPath("appData"), "OpenBankingHub");

app.setPath("userData", appDataPath);
app.setPath("cache", path.join(appDataPath, "Cache"));

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },

    autoHideMenuBar: true,
  });

  if (!app.isPackaged) {
    mainWindow.loadURL("http://localhost:5173");
  } else {
    mainWindow.loadURL("https://bank-hub-iota.vercel.app/");
  }

  mainWindow.webContents.on("did-fail-load", (event, errorCode, errorDescription) => {
    console.error("Failed to load:", errorCode, errorDescription);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});