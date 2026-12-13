const {app, BrowserWindow, dialog, shell, ipcMain} = require('electron');
const {spawn} = require('child_process');
const readline = require('readline');
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../dist');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.ev3lab':'application/json'};
let server;
let direct = null;
function closeDirect() { if (direct) { const child = direct; direct = null; child.kill(); } }

app.whenReady().then(() => {
  server = http.createServer((req, res) => {
    let name;
    try { name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
    const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404).end(); return; }
      res.writeHead(200, {'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'X-Content-Type-Options':'nosniff'}); res.end(data);
    });
  });
  server.on('error', () => { dialog.showErrorBox('Aula EV3', 'No se puede iniciar el servidor local. Cierra otra instancia de Aula EV3 y vuelve a intentarlo.'); app.quit(); });
  server.listen(18765, '127.0.0.1', () => {
    const origin = `http://127.0.0.1:${server.address().port}`;
    const win = new BrowserWindow({width: 1400, height: 900, minWidth: 700, minHeight: 500, title:'Aula EV3', icon:path.join(root,'logo-instituto.jpg'), webPreferences:{nodeIntegration:false, contextIsolation:true, sandbox:true,preload:path.join(__dirname,'preload.js')}});
    ipcMain.handle('bt-direct-connect', async (event, address) => {
      if (event.sender !== win.webContents || process.platform !== 'linux') throw Error('Conexión directa no disponible.');
      if (typeof address !== 'string' || !/^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(address)) throw Error('Dirección Bluetooth no válida.');
      if (direct) throw Error('Ya hay una conexión directa abierta.');
      const child = spawn('python3', ['-u', path.join(__dirname, 'bluetooth_direct.py'), address], {stdio:['pipe','pipe','pipe']});
      direct = child;
      child.stderr.resume();
      return await new Promise((resolve, reject) => {
        let settled = false;
        const finish = (error) => { if (!settled) { settled = true; error ? reject(Error(error)) : resolve(); } };
        const timer = setTimeout(() => { finish('Tiempo de conexión agotado.'); if (direct === child) closeDirect(); }, 20000);
        readline.createInterface({input:child.stdout}).on('line', line => {
          let msg; try { msg = JSON.parse(line); } catch { return; }
          if (msg.event === 'connected') { clearTimeout(timer); finish(); }
          else if (msg.event === 'error') { clearTimeout(timer); if (!settled) finish('Bluetooth directo: ' + msg.message); else if (!win.isDestroyed()) win.webContents.send('bt-direct-event', msg); }
          else if (!win.isDestroyed()) win.webContents.send('bt-direct-event', msg);
        });
        child.on('error', e => { clearTimeout(timer); finish('No se pudo iniciar Python 3: ' + e.message); });
        child.on('exit', () => { clearTimeout(timer); if (direct === child) direct = null; finish('No se pudo abrir la conexión Bluetooth.'); if (!win.isDestroyed()) win.webContents.send('bt-direct-event', {event:'closed'}); });
      });
    });
    ipcMain.handle('bt-direct-write', (event, data) => {
      if (event.sender !== win.webContents || !direct || !Array.isArray(data) || data.length > 4096 || !data.every(n => Number.isInteger(n) && n >= 0 && n <= 255)) throw Error('Conexión directa no disponible.');
      direct.stdin.write(JSON.stringify({data:Buffer.from(data).toString('base64')}) + '\n');
    });
    ipcMain.handle('bt-direct-close', event => { if (event.sender === win.webContents) closeDirect(); });
    win.on('closed', closeDirect);
    win.removeMenu();
    const ses = win.webContents.session;
    ses.on('select-hid-device', async (event, details, callback) => {
      event.preventDefault();
      const devices = details.deviceList.filter(d => d.vendorId === 0x0694 && d.productId === 0x0005);
      if (!devices.length) { await dialog.showMessageBox(win,{type:'info', message:'No se ha encontrado el EV3 por USB.', detail:'Comprueba que está encendido y conectado con un cable de datos. En Linux puede ser necesario configurar los permisos del dispositivo.'}); callback(''); return; }
      const result = await dialog.showMessageBox(win,{type:'question', message:'Selecciona el EV3', buttons:[...devices.map((d,i)=>d.productName || `EV3 ${i+1}`),'Cancelar'], cancelId:devices.length});
      callback(devices[result.response]?.deviceId || '');
    });
    ses.on('select-serial-port', async (event, ports, contents, callback) => {
      event.preventDefault();
      // Linux expone muchos ttyS internos; no son puertos Bluetooth del EV3.
      const candidates = process.platform === 'linux'
        ? ports.filter(p => /(?:^|\/)rfcomm\d+/i.test(p.portName || '') || /ev3|mindstorms|bluetooth/i.test([p.displayName, p.portName].filter(Boolean).join(' ')))
        : ports;
      if (!candidates.length) {
        await dialog.showMessageBox(win,{type:'info',message:'No se ha encontrado un puerto Bluetooth del EV3.',detail:'Enciende el Bluetooth del EV3 y emparéjalo desde los ajustes de Linux. Después vuelve a intentarlo. Algunos equipos necesitan configurar un puerto serie Bluetooth (RFCOMM) y sus permisos; el emparejamiento por sí solo puede no crearlo.'});
        callback(''); return;
      }
      if (candidates.length > 8) {
        await dialog.showMessageBox(win,{type:'info',message:'Se han encontrado demasiados puertos Bluetooth.',detail:'Desconecta los dispositivos Bluetooth que no necesites y vuelve a intentarlo.'});
        callback(''); return;
      }
      const result = await dialog.showMessageBox(win,{type:'question',message:'Selecciona el puerto Bluetooth del EV3',buttons:[...candidates.map(p=>p.displayName || p.portName || p.portId),'Cancelar'],cancelId:candidates.length});
      callback(candidates[result.response]?.portId || '');
    });
    win.webContents.setWindowOpenHandler(({url}) => { if (url.startsWith(origin + '/')) return {action:'allow', overrideBrowserWindowOptions:{webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}}}; if (/^https?:/.test(url)) shell.openExternal(url); return {action:'deny'}; });
    win.webContents.on('will-navigate', (event, url) => { if (!url.startsWith(origin + '/')) event.preventDefault(); });
    win.loadURL(origin + '/');
  });
});
app.on('window-all-closed', () => { if (server) server.close(); app.quit(); });
