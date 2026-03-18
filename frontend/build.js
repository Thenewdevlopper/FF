const { execSync } = require('child_process');
try {
  execSync('npm run build', { encoding: 'utf8', stdio: 'pipe' });
  console.log('Build succeeded');
} catch (e) {
  require('fs').writeFileSync('build_err.txt', e.stdout + '\n' + e.stderr);
  console.log('Build failed, errors written to build_err.txt');
}
