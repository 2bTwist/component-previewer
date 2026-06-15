import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['lib/**', 'node_modules/**', 'example/**', '*.config.*'] },
  ...tseslint.configs.recommended,
);
