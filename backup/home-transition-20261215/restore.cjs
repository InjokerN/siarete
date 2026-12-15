const fs = require('node:fs');
const z = require('node:zlib');
const path = require('node:path');
const crypto = require('node:crypto');
const archive = fs.readFileSync(path.join(__dirname, 'source.json.gz'));
if (crypto.createHash('sha256').update(archive).digest('hex') !== '5703a6400e8076d146ed06e4caf12fa73588078877f22bcce9795efa7b2da110') throw Error('Damaged backup');
const source = JSON.parse(z.gunzipSync(archive));
const verify = process.argv.includes('--verify');
const root = path.resolve(__dirname,'../..');
if (!fs.existsSync(path.join(root,'src/pages/index.astro'))) throw Error('Wrong workspace');
const current = {};
for (const name in source) {
  const p = path.join(root,name);
  if (fs.existsSync(p)) current[name] = fs.readFileSync(p).toString('base64');
}
const changed = Object.keys(source).filter(name=>source[name]!==current[name]);
if (!verify && changed.length) {
  const safety = path.join(__dirname,'before-restore-'+Date.now()+'.json.gz');
  fs.writeFileSync(safety,z.gzipSync(JSON.stringify(current)),{flag:'wx'});
  for (const name of changed) {
    const p = path.join(root,name);
    fs.mkdirSync(path.dirname(p),{recursive:true});
    fs.writeFileSync(p,Buffer.from(source[name],'base64'));
    if (fs.readFileSync(p).toString('base64')!==source[name]) throw Error(name);
  }
}
console.log('Verified',Object.keys(source).length,'files.',verify?'Differences:':'Restored:',changed);
