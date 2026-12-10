import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const input = JSON.parse(fs.readFileSync('src/sample.json'));
const serveUrl = await bundle({entryPoint: 'src/index.ts', publicDir: 'public'});
const opts = {browserExecutable: '/tmp/chromium', chromiumOptions: {gl: 'swangle'}};
const composition = await selectComposition({serveUrl, id: 'Dynamic', inputProps: input, ...opts});
await renderMedia({composition, serveUrl, codec: 'h264', outputLocation: 'out/preview.mp4', inputProps: input, frameRange: [0, 585], imageFormat: 'jpeg', jpegQuality: 90, concurrency: 1, ...opts, onProgress: ({progress}) => { if (Math.round(progress * 100) % 10 === 0) console.log('progreso', Math.round(progress * 100)); }});
console.log('LISTO');
