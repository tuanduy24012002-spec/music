module.exports = {
  // nativewind provides a preset-style export for Babel. Put it in presets
  // so Babel doesn't treat a preset object as a plugin (which causes the
  // ".plugins is not a valid Plugin property" error).
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  // Add plugins below. `react-native-reanimated/plugin` must be last in the
  // plugins array per reanimated installation instructions.
  plugins: ['react-native-worklets/plugin'],
};
