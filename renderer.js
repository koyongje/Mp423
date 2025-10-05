const { ipcRenderer } = require('electron');

let selectedFolder = '';

// DOM elements
const selectFolderBtn = document.getElementById('selectFolder');
const folderDropdown = document.getElementById('folderDropdown');
const startConversionBtn = document.getElementById('startConversion');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const currentFileDiv = document.getElementById('currentFile');
const logContent = document.getElementById('logContent');
const completionMessage = document.getElementById('completionMessage');

// Select folder handler
selectFolderBtn.addEventListener('click', async () => {
  const folder = await ipcRenderer.invoke('select-folder');
  if (folder) {
    selectedFolder = folder;
    folderDropdown.innerHTML = `<option value="${folder}">${folder}</option>`;
    startConversionBtn.disabled = false;
    resetUI();
  }
});

// Start conversion handler
startConversionBtn.addEventListener('click', async () => {
  if (!selectedFolder) return;

  // Reset UI
  resetUI();
  startConversionBtn.disabled = true;
  selectFolderBtn.disabled = true;

  // Start conversion
  const result = await ipcRenderer.invoke('convert-files', selectedFolder);

  if (result.success) {
    completionMessage.style.display = 'flex';
  } else {
    addLog(`Error: ${result.error}`);
  }

  startConversionBtn.disabled = false;
  selectFolderBtn.disabled = false;
});

// Listen for progress updates
ipcRenderer.on('progress', (event, percent) => {
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
});

// Listen for current file updates
ipcRenderer.on('current-file', (event, fileName) => {
  currentFileDiv.textContent = `Currently Converting: ${fileName}`;
});

// Listen for log messages
ipcRenderer.on('log-message', (event, message) => {
  addLog(message);
});

// Helper functions
function addLog(message) {
  const currentLog = logContent.textContent;
  logContent.textContent = currentLog ? `${currentLog}\n${message}` : message;
  logContent.scrollTop = logContent.scrollHeight;
}

function resetUI() {
  progressFill.style.width = '0%';
  progressText.textContent = '0%';
  currentFileDiv.textContent = '';
  logContent.textContent = '';
  completionMessage.style.display = 'none';
}
