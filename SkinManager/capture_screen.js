const WebSocket = globalThis.WebSocket;
const fs = require('fs');
const path = require('path');

async function checkConsoleAndScreenshot() {
  const portFile = path.join(process.env.APPDATA, 'Antigravity', 'DevToolsActivePort');
  const port = fs.readFileSync(portFile, 'utf8').trim().split('\n')[0].trim();
  const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = list.find(p => p.type === 'page' && p.url && p.url.startsWith('http'))
    || list.find(p => p.type === 'page')
    || list[0];
  if (!page) throw new Error('No Antigravity page target found');
  const fileName = process.argv[2] ? path.basename(process.argv[2]) : 'current_screen.png';
  const ws = new WebSocket(page.webSocketDebuggerUrl);

  ws.onopen = () => {
    // Enable console and runtime
    ws.send(JSON.stringify({ id: 1, method: 'Page.captureScreenshot', params: { format: 'png' } }));
  };

  ws.onmessage = (e) => {
    const data = JSON.parse(e.data);
    if (data.id === 1 && data.result && data.result.data) {
      const buffer = Buffer.from(data.result.data, 'base64');
      const outDir = path.join(__dirname, '..', 'screenshots');
      if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
      const outPath = path.join(outDir, fileName);
      fs.writeFileSync(outPath, buffer);
      console.log('Saved screenshot to:', outPath);
      ws.close();
      process.exit(0);
    }
  };
}

checkConsoleAndScreenshot().catch(console.error);
