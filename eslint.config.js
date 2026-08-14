import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['dist/**', 'node_modules/**', '.next/**', 'coverage/**'],
  },
  {
    rules: {
      // Transforma regras estritas em avisos para não travar a esteira inicial
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/ban-ts-comment': 'off', // Permite @ts-ignore já existentes
      'prefer-const': 'warn',
      'no-useless-assignment': 'warn',
      'no-unused-vars': 'off', // Usa a regra do TypeScript acima
    },
  }
);