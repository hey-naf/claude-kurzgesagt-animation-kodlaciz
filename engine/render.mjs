// render.mjs — frame-exact capture: puppeteer calls window.render(t) for every frame, pipes PNGs into ffmpeg.
//   node render.mjs <story>   (16:9, 1920x1080)
//   node render.mjs <story>                      full video  -> stories/<story>/out/<name>.mp4 (with stories/<story>/audio/mix.wav if present)
//   node render.mjs <story> --stills=1,5.5,12    contact sheet of chosen seconds -> stories/<story>/out/stills.jpg
//   options: --scale=0.5 (draft), --from=s --to=s (a part), --crf=16
//   resumable: --resume (or --frames=DIR) writes deterministic PNGs, skips existing frames, then encodes
//              --cacheonly fills the frame cache and exits
import puppeteer from 'puppeteer-core';
import crypto from 'node:crypto';
import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(3).map(a => a.replace(/^--/, '').split(/=(.*)/s)).map(([k, v]) => [k, v ?? '1']));
const story = process.argv[2] || 'never-still';
const SD = path.join(here, '..', 'stories', story), OUT = path.join(SD, 'out'); fs.mkdirSync(OUT, { recursive: true });
const scale = +(args.scale || 1);
const RESUME = ('resume' in args) || ('frames' in args) || ('cacheonly' in args);
const CHROME = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => fs.existsSync(p));

const { server, port } = await startServer();
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', protocolTimeout: 0,
  args: ['--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-gpu-rasterization', '--hide-scrollbars', '--force-device-scale-factor=1', ...(process.env.NO_SANDBOX ? ['--no-sandbox'] : [])] });   // NO_SANDBOX=1 for containers that run as root
const page = await browser.newPage();
page.on('pageerror', e => console.log('PAGEERROR', e.message));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.text()); });
await page.setViewport({ width: 960, height: 540 });
await page.goto(`http://127.0.0.1:${port}/engine/index.html?story=${story}&capture=1&scale=${scale}`, { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready, { timeout: 120000 });
const meta = await page.evaluate(() => window.__meta);
fs.mkdirSync(path.join(SD, 'audio'), { recursive: true });
fs.writeFileSync(path.join(SD, 'audio', 'cues.json'), JSON.stringify({ DUR: meta.DUR, cues: meta.CUES, lines: meta.LINES, shots: meta.SHOTS }, null, 1));
if (args.cues) { console.log('cues written'); await browser.close(); server.close(); process.exit(0); }
const grab = async t => {
  const url = await page.evaluate(t => { window.render(t); return document.getElementById('out').toDataURL('image/png'); }, t);
  return Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
};

if (args.stills) {
  const times = args.stills.split(',').map(Number);
  const dir = path.join(OUT, 'stills'); fs.mkdirSync(dir, { recursive: true });
  const files = [];
  for (const t of times) { const f = path.join(dir, `s_${t.toFixed(2)}.png`); fs.writeFileSync(f, await grab(t)); files.push(f); }
  const cols = Math.min(files.length, +(args.cols || 3)), rows = Math.ceil(files.length / cols);
  const inputs = files.flatMap(f => ['-i', f]);
  const lay = files.map((_, i) => `${(i % cols) * 640}_${Math.floor(i / cols) * 360}`).join('|');
  const sheet = path.join(OUT, args.name || 'stills.jpg');
  const scaleF = files.map((_, i) => `[${i}:v]scale=640:360[v${i}]`).join(';');
  const filt = files.length === 1 ? `[0:v]scale=640:360` : `${scaleF};${files.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${files.length}:layout=${lay}:fill=black`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', filt, '-q:v', '3', sheet]);
  console.log('sheet', sheet);
} else {
  const FPS = meta.FPS, from = +(args.from || 0), to = +(args.to || meta.DUR), N = Math.round((to - from) * FPS), F0 = Math.round(from * FPS);
  const name = args.name || meta.NAME + (scale !== 1 ? `_x${scale}` : '');

  // The default path is unchanged: frames are piped straight to ffmpeg. The cache is opt-in
  // because a stale scene file mixed into an old cache would silently ship the wrong film.
  if (RESUME) {
    const FD = path.resolve(args.frames || path.join(OUT, 'frames_' + (scale !== 1 ? `x${scale}` : 'full')));
    fs.mkdirSync(FD, { recursive: true });
    const stampPath = path.join(FD, '.cache.json');
    const fingerprint = (() => {
      const h = crypto.createHash('sha256');
      const files = [];
      for (const dir of [SD, path.join(here, 'src')]) {
        if (!fs.existsSync(dir)) continue;
        for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) files.push(path.join(dir, f));
      }
      files.push(path.join(here, 'index.html'));
      files.sort();
      for (const f of files) { h.update(path.relative(here, f)); h.update(fs.readFileSync(f)); }
      h.update(JSON.stringify({ scale, from, to, fps: FPS }));
      return h.digest('hex').slice(0, 16);
    })();
    let stamp = null;
    try { stamp = JSON.parse(fs.readFileSync(stampPath, 'utf8')); } catch { /* no stamp yet */ }
    for (const f of fs.readdirSync(FD)) if (f.endsWith('.tmp')) fs.unlinkSync(path.join(FD, f)); // stale partials from a killed run
    const hasFrames = fs.readdirSync(FD).some(f => /^frame_\d{5}\.png$/.test(f));
    if (stamp && stamp.fingerprint !== fingerprint) {
      console.error(`Frame cache ${FD} was built from different story or render settings.`);
      console.error(`cached ${stamp.fingerprint}; current ${fingerprint}. Move the cache aside or pass a new --frames=DIR.`);
      await browser.close(); server.close(); process.exit(1);
    }
    if (!stamp && hasFrames) {
      console.error(`Frame cache ${FD} has no .cache.json fingerprint. Move it aside or pass a new --frames=DIR.`);
      await browser.close(); server.close(); process.exit(1);
    }
    if (!stamp) fs.writeFileSync(stampPath, JSON.stringify({ fingerprint, from, to, scale, fps: FPS, created: new Date().toISOString() }, null, 1));
    const fn = k => path.join(FD, `frame_${String(k).padStart(5, '0')}.png`);
    const t1 = Date.now(); let done = 0, skipped = 0;
    for (let i = 0; i < N; i++) {
      const k = F0 + i, f = fn(k);
      if (fs.existsSync(f) && fs.statSync(f).size > 0) { skipped++; continue; }
      const buf = await grab(k / FPS);
      fs.writeFileSync(f + '.tmp', buf); fs.renameSync(f + '.tmp', f); done++;
      if (done % 30 === 0) process.stdout.write(`frame ${i + 1}/${N}  rendered ${done} skipped ${skipped}  ${((Date.now() - t1) / 1000).toFixed(0)} s\n`);
    }
    console.log(`cache ready: ${N} frames (${done} rendered, ${skipped} skipped) in ${((Date.now() - t1) / 1000).toFixed(1)} s`);
    if (args.cacheonly) { await browser.close(); server.close(); process.exit(0); }
    const silent = path.join(OUT, name + '_video.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-start_number', String(F0), '-i', path.join(FD, 'frame_%05d.png'), '-frames:v', String(N),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(args.crf || 16), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', silent]);
    const mix = path.join(SD, 'audio', 'mix.wav');
    const final = path.join(OUT, name + '.mp4');
    if (fs.existsSync(mix)) {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-ss', String(from), '-t', String(to - from), '-i', mix, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', final]);
      fs.unlinkSync(silent);
    } else fs.renameSync(silent, final);
    console.log('->', final);
  } else {
    const silent = path.join(OUT, name + '_video.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(args.crf || 16), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', silent], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t1 = Date.now();
    for (let i = 0; i < N; i++) {
      const buf = await grab(from + i / FPS);
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 30 === 0) process.stdout.write(`frame ${i}/${N}  ${((Date.now() - t1) / 1000).toFixed(0)} s\r`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log(`\n${N} frames in ${((Date.now() - t1) / 1000).toFixed(1)} s`);
    const mix = path.join(SD, 'audio', 'mix.wav');
    const final = path.join(OUT, name + '.mp4');
    if (fs.existsSync(mix)) {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-ss', String(from), '-t', String(to - from), '-i', mix, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', final]);
      fs.unlinkSync(silent);
    } else fs.renameSync(silent, final);
    console.log('->', final);
  }
}
await browser.close(); server.close();
