const os = require('os');

// Patch os.availableParallelism for Node.js versions that don't support it
if (typeof os.availableParallelism !== 'function') {
  os.availableParallelism = function() {
    return os.cpus().length;
  };
}

const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
