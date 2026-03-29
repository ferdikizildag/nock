const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add resolutions or other fixes if needed
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];

module.exports = config;
