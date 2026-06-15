const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { getConfig } = require('react-native-builder-bob/metro-config');
const pkg = require('../package.json');

// bob's helper wires the monorepo: watches the library root, resolves
// `component-previewer` to its `source` (./src) so editing library source
// hot-reloads here with no rebuild, and blocks duplicate nested node_modules.
module.exports = getConfig(getDefaultConfig(__dirname), {
  root: path.resolve(__dirname, '..'),
  pkg,
  project: __dirname,
});
