const fs = require('node:fs');
const path = require('node:path');

const target = path.resolve(__dirname, '..', 'node_modules');
try {
  const entry = fs.lstatSync(target);
  if (entry.isSymbolicLink()) {
    console.error('STOP: node_modules is a symbolic link. Use an isolated project directory before running npm ci.');
    process.exit(1);
  }
  if (!entry.isDirectory()) {
    console.error('STOP: node_modules exists but is not a directory.');
    process.exit(1);
  }
  console.log('node_modules is a local directory. Check mounts before npm ci.');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.log('node_modules is absent. A clean install can create a local directory.');
}
