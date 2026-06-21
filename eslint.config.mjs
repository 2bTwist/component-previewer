import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['lib/**', 'node_modules/**', 'example/node_modules/**', '**/*.config.*'] },
  ...tseslint.configs.recommended,
);
