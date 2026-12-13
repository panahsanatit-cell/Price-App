const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// فقط به همین دامنه‌ها اجازه‌ی درخواست داده می‌شود
const ALLOWED = [
  'api.gold-api.com',
  'query1.finance.yahoo.com',
  'query2.finance.yahoo.com',
  'call3.tgju.org',
  'www.tgju.org',
  'tgju.org',
  'api.tgju.org'
];

ipcMain.handle('fetch-json', async (_e, url) => {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !ALLOWED.includes(u.hostname)) throw new Error('blocked');
  const r = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', Accept: 'application/json' },
    signal: AbortSignal.timeout(12000)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
});

ipcMain.handle('fetch-text', async (_e, url) => {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !ALLOWED.includes(u.hostname)) throw new Error('blocked');
  const r = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', Accept: 'text/html' },
    signal: AbortSignal.timeout(15000)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 780,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
