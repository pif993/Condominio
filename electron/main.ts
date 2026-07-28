import { app, BrowserWindow, ipcMain, safeStorage } from 'electron';
import path from 'node:path';
import fs from 'node:fs/promises';

type Expense = { id:string; date:string; supplier:string; category:string; amount:number; status:'pagata'|'in scadenza' };
const validExpenses = (value: unknown): value is Expense[] => Array.isArray(value) && value.length <= 10_000 && value.every((e) => {
  if (!e || typeof e !== 'object') return false;
  const x = e as Record<string, unknown>;
  return typeof x.id === 'string' && x.id.length <= 100 && /^\d{4}-\d{2}-\d{2}$/.test(String(x.date)) && typeof x.supplier === 'string' && x.supplier.length <= 200 && typeof x.category === 'string' && x.category.length <= 100 && typeof x.amount === 'number' && Number.isFinite(x.amount) && x.amount >= 0 && (x.status === 'pagata' || x.status === 'in scadenza');
});
const file = (name:string) => path.join(app.getPath('userData'), `${name}.vault`);
async function writeSecret(name:string, data:string) {
  if (!safeStorage.isEncryptionAvailable()) throw new Error('Crittografia di sistema non disponibile');
  await fs.mkdir(app.getPath('userData'), { recursive:true, mode:0o700 });
  await fs.writeFile(file(name), safeStorage.encryptString(data), { mode:0o600 });
}
async function readSecret(name:string) {
  try { return safeStorage.decryptString(await fs.readFile(file(name))); } catch { return ''; }
}

function createWindow() {
  const win = new BrowserWindow({ width:1440, height:920, minWidth:1100, minHeight:700, titleBarStyle:'hiddenInset', backgroundColor:'#f3f6f4', webPreferences:{ preload:path.join(__dirname,'preload.js'), contextIsolation:true, nodeIntegration:false, sandbox:true } });
  win.webContents.setWindowOpenHandler(() => ({ action:'deny' }));
  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) void win.loadURL(devUrl); else void win.loadFile(path.join(__dirname,'../dist/index.html'));
}

app.whenReady().then(() => {
  ipcMain.handle('vault:load', async () => { const raw=await readSecret('expenses'); return raw ? JSON.parse(raw) : []; });
  ipcMain.handle('vault:save', async (_e, data) => { if(!validExpenses(data)) throw new Error('Dati spesa non validi'); await writeSecret('expenses',JSON.stringify(data)); return true; });
  ipcMain.handle('settings:has-api-key', async () => Boolean(await readSecret('gemini-key')));
  ipcMain.handle('settings:set-api-key', async (_e,key) => { if(typeof key!=='string'||key.length<20||key.length>500) throw new Error('Chiave API non valida'); await writeSecret('gemini-key',key.trim()); return true; });
  ipcMain.handle('ai:analyze', async (_e,data) => {
    if(!validExpenses(data)) throw new Error('Dati spesa non validi');
    const key=await readSecret('gemini-key'); if(!key) throw new Error('Configura prima la chiave Gemini');
    const compact=data.map(({date,supplier,category,amount,status})=>({date,supplier,category,amount,status}));
    const prompt=`Sei un revisore di spese condominiali. Analizza esclusivamente i dati forniti. Evidenzia anomalie, variazioni e 3 azioni concrete. Non inventare dati. Rispondi in italiano, massimo 220 parole. Dati: ${JSON.stringify(compact)}`;
    const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),30_000);
    try {
      const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.2,maxOutputTokens:500}}),signal:controller.signal});
      if(!response.ok) throw new Error(`Gemini non disponibile (${response.status})`);
      const result=await response.json() as {candidates?:Array<{content?:{parts?:Array<{text?:string}>}}>};
      return result.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('') || 'Nessuna analisi disponibile.';
    } finally { clearTimeout(timer); }
  });
  createWindow();
  app.on('activate',()=>{ if(BrowserWindow.getAllWindows().length===0) createWindow(); });
});
app.on('window-all-closed',()=>{ if(process.platform!=='darwin') app.quit(); });
