import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
 {ignores:['node_modules/**','dist/**','client/public/**','server/data/**']},
 js.configs.recommended,
 ...tseslint.configs.recommended,
 {
  files:['**/*.{ts,js,mjs}'],
  languageOptions:{globals:{console:'readonly',process:'readonly',Buffer:'readonly',URL:'readonly',fetch:'readonly',setTimeout:'readonly',clearTimeout:'readonly',setInterval:'readonly',clearInterval:'readonly',structuredClone:'readonly'}},
  rules:{'@typescript-eslint/no-unused-vars':['error',{argsIgnorePattern:'^_',caughtErrorsIgnorePattern:'^_'}]}
 },
 {files:['**/*.ts'],rules:{'no-undef':'off'}},
 {files:['**/*.{js,mjs}'],rules:{'@typescript-eslint/no-require-imports':'off'}}
);
