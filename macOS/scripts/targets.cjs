// Each entry pins the CPU, upstream snapshot and deployment target together.
function snapshot(revision, version, sha256, arch = 'x86_64') {
  const folder = arch === 'arm64' ? 'Mac_Arm' : 'Mac';
  return {
    arch, version, sha256, directory: 'chrome-mac',
    archive: `chromium-${arch === 'arm64' ? 'arm' : 'mac'}-${revision}.zip`,
    url: `https://storage.googleapis.com/chromium-browser-snapshots/${folder}/${revision}/chrome-mac.zip`,
  };
}

const lion = {
  arch: 'x86_64',
  version: '124.0.6367.207.1',
  archive: 'chromium-legacy-124.0.6367.207.1.tar.xz',
  url: 'https://github.com/blueboxd/chromium-legacy/releases/download/stable/124.0.6367.207.1.tar.xz',
  directory: '124.0.6367.207.1',
  sha256: '376e4ba89deef2defecbeffb5a21072f11974b390daa4d3e87b6299bf19721af',
};
const catalina = snapshot(1331485, '128.0.6613.0', '0a3d18efd00b3406f66139a673616b4b2b4b00323776678cb82295996f5a6733');
const bigSur = snapshot(1465706, '138.0.7204.0', '10122bae271f1cefbc18cc36cf5ee59b8358bdd0eebf8d6b9dccc9e6a21cacbf');
const monterey = snapshot(1639788, '150.0.7871.0', '40efc346439dee872303b9fa033482328288dfe5921440512593d3024c2f3df2');
const intel = snapshot(1763781, '161.0.8204.0', 'f807459042e976f2ae79a62dbbcfe9c540f5591e93ffb62cd046379c6fed0eeb');
const arm = snapshot(1763781, '161.0.8204.0', '5483bfdbb2371817d72e5c6cce77cd70cdcfef25428bc570fae0513bab44849b', 'arm64');

const archives = [
  ['10.12', 'Sierra', lion],
  ['10.13', 'High-Sierra', lion],
  ['10.14', 'Mojave', lion],
  ['10.15', 'Catalina', catalina],
  ['11', 'Big-Sur', bigSur],
  ['12', 'Monterey', monterey],
  ['13', 'Ventura', intel],
  // Sonoma has separate Preview and Electron disk images.
  ['15', 'Sequoia', intel],
  ['26', 'Tahoe', arm],
  ['27', 'Golden-Gate', arm],
];
const releases = new Map(archives.map(([version, , engine]) => [version, engine]));
const names = new Map(archives.map(([version, name]) => [version, name]));

const previewVersion = '0.2.2';
const prefix = 'Monkey-Browser-macOS';
function macArchiveName(version) {
  const engine = releases.get(version);
  if (!engine) throw new Error(`Нет ZIP для macOS ${version}`);
  const cpu = engine.arch === 'arm64' ? 'Apple-Silicon' : 'Intel';
  return `${prefix}-${version}-${names.get(version)}-${cpu}-Preview-${previewVersion}.zip`;
}

const lionDMG = `${prefix}-10.7-Lion-Intel-Legacy-124.dmg`;
const sonomaDMG = {
  preview: `${prefix}-14-Sonoma-Intel-Preview-${previewVersion}.dmg`,
  electron: `${prefix}-14-Sonoma-Intel-Electron-${require('../../package.json').version}.dmg`,
};

module.exports = { lion, intel, releases, previewVersion, macArchiveName, lionDMG, sonomaDMG };
