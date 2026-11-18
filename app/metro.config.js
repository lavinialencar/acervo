const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// expo-sqlite no alvo web (wa-sqlite) importa um arquivo .wasm; sem isto o
// Metro não sabe resolvê-lo. Só afeta o preview web, usado aqui pra
// verificação local; Android e iPhone usam SQLite nativo, sem WASM.
config.resolver.assetExts.push('wasm');

module.exports = config;
