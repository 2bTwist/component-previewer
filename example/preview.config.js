// Preview.js config (next to package.json). React Native support is
// experimental: we render RN components in the editor panel by aliasing
// react-native -> react-native-web (the same trick as `expo start --web`).
module.exports = {
  wrapper: {
    path: '__previewjs__/Wrapper.tsx',
    componentName: 'Wrapper',
  },
  vite: {
    resolve: {
      alias: {
        'react-native': 'react-native-web',
      },
    },
  },
};
