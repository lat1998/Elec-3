// Full name: Marvin [ADD YOUR FULL NAME]
// IV-BSIT C | N3 | 2026-11-22
const fs = require('node:fs');
const path = require('node:path');
const folder = path.join(__dirname, 'files');
const [command, filename, ...words] = process.argv.slice(2);
const content = words.join(' ');
console.log('Manuelito Latiza | IV-BSIT C | N3');

function list() {
  const names = fs.readdirSync(folder);
  for (const name of names) {
    const full = path.join(folder, name);
    if (!fs.statSync(full).isFile()) continue;
    console.log('Full path:', full);
    console.log('Name:', path.basename(full));
    console.log('Extension:', path.extname(full));
    console.log('Contents:', fs.readFileSync(full, 'utf8'));
    console.log('---');
  }
}

try {
  fs.mkdirSync(folder, { recursive: true });
  if (command === 'list') {
    list();
  } else {
    if (!filename || /[\\/:*?"<>|]/.test(filename) || path.extname(filename) !== '.txt') throw new Error('Use a simple .txt filename.');
    const target = path.join(folder, filename);
    if (['create', 'update'].includes(command) && words.length === 0) throw new Error('Provide some text.');
    function runFileCommand() {
      if (command === 'read') return console.log(fs.readFileSync(target, 'utf8'));
      if (command === 'delete') {
        fs.unlinkSync(target);
        return console.log('Removed file.');
      }
      if (command === 'create') {
        fs.writeFileSync(target, content, { flag: 'wx' });
        return console.log('File created.');
      }
      if (command === 'update') {
        const previous = fs.readFileSync(target, 'utf8');
        fs.writeFileSync(target, [previous, content].join('\n'));
        return console.log('Updated file.');
      }
      throw new Error('Use a command listed in the README.');
    }
    runFileCommand();

  }
} catch (error) {
  if (error.code === 'ENOENT') console.log('Error: File not found.');
  else if (error.code === 'EEXIST') console.log('Error: File already exists.');
  else console.log('Error:', error.message);
  process.exitCode = 1;
}
