const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;

ffmpeg.setFfmpegPath(ffmpegPath);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 520,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    titleBarStyle: 'hiddenInset',
    frame: process.platform === 'darwin',
    backgroundColor: '#f5f5f5'
  });

  mainWindow.loadFile('index.html');

  // Open DevTools in development mode
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Handle folder selection
ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

// Handle conversion
ipcMain.handle('convert-files', async (event, folderPath) => {
  try {
    // Find all MP4 files
    const files = fs.readdirSync(folderPath)
      .filter(file => file.toLowerCase().endsWith('.mp4'))
      .map(file => path.join(folderPath, file));

    event.sender.send('log-message', `- Found ${files.length} MP4 files`);

    if (files.length === 0) {
      return { success: false, error: 'No MP4 files found' };
    }

    let converted = 0;

    for (const inputFile of files) {
      const fileName = path.basename(inputFile, '.mp4');
      const outputFile = path.join(folderPath, `${fileName}.mp3`);

      event.sender.send('current-file', path.basename(inputFile));
      event.sender.send('log-message', `- Converting: ${path.basename(inputFile)}`);

      await new Promise((resolve, reject) => {
        ffmpeg(inputFile)
          .toFormat('mp3')
          .audioBitrate(192)
          .on('end', () => {
            converted++;
            const progress = Math.round((converted / files.length) * 100);
            event.sender.send('progress', progress);
            event.sender.send('log-message', `  → Done`);
            resolve();
          })
          .on('error', (err) => {
            event.sender.send('log-message', `  → Error: ${err.message}`);
            reject(err);
          })
          .save(outputFile);
      });
    }

    return { success: true, count: files.length };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
