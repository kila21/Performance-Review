import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["dist/**", "node_modules/**"]
  },
  ...tseslint.configs.recommended,
  {
    files: ["webapp/**/*.ts"],
    // The repo has several tsconfig.json files (root CAP, each app); point the parser at this app's.
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {}
  }
);
