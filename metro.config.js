const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push("mjs");
config.resolver.assetExts.push("tflite");

config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === 'leaflet') {
        return {
            filePath: path.resolve(__dirname, 'node_modules/leaflet/dist/leaflet.js'),
            type: 'sourceFile',
        };
    }
    return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });
