module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['react-native-gesture-handler/jestSetup.js', './jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((@react-native|@react-navigation|react-native(?:-[^/]+)?)(/|$)))',
  ],
};
