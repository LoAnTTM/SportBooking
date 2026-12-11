module.exports = function (api) {
  api.cache(false);
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      ...(process.env.NODE_ENV === 'test' ? [] : [['module:react-native-dotenv']]),
      ['react-native-reanimated/plugin'],
      [
        'module-resolver',
        {
          alias: {
            '@': './src/',
            tests: ['./__tests__/'],
          },
        },
      ],
    ],
  };
};
