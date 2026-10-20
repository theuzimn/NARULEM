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
 {files:['**/*.{js,mjs}'],rules:{'@typescript-eslint/no-require-imports':'off'}},
 // The scripts below are Node/Playwright drivers whose page.evaluate callbacks
 // execute in the browser, not in Node. Scope browser globals to these reviews.
 {files:['tools/character_pipeline/**/*.mjs'],languageOptions:{globals:{
  window:'readonly',document:'readonly',Event:'readonly',innerWidth:'readonly',innerHeight:'readonly',scrollTo:'readonly',getComputedStyle:'readonly'
 }}},
 // Lexical page bindings used only inside Playwright's browser-evaluated callbacks.
 {files:['tools/character_pipeline/check_weapon_proxy01.mjs'],languageOptions:{globals:{cards:'readonly'}}},
 {files:['tools/character_pipeline/check_weapon_proxy02.mjs'],languageOptions:{globals:{images:'readonly',elapsed:'readonly',visible:'readonly'}}},
 {files:['tools/character_pipeline/check_weapon_proxy03.mjs'],languageOptions:{globals:{images:'readonly'}}}
);
