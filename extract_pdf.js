const fs = require('fs');
const path = require('path');
const { PdfParse } = require('pdf-parse');
const buf = fs.readFileSync(path.join(__dirname, '..', 'Prueba tecnica para AP1.pdf'));
const parser = new PdfParse();
parser.parse(buf).then(d => console.log(d.text || JSON.stringify(d))).catch(e => {
  // fallback: try default export
  const mod = require('pdf-parse');
  console.log('Keys:', Object.keys(mod));
  if (typeof mod === 'function') {
    mod(buf).then(d2 => console.log(d2.text)).catch(console.error);
  } else if (mod.default && typeof mod.default === 'function') {
    mod.default(buf).then(d2 => console.log(d2.text)).catch(console.error);
  } else {
    console.error('Could not figure out how to use pdf-parse');
    console.error('Original error:', e.message);
  }
});
