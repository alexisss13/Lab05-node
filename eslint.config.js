// eslint.config.js (o .mjs si prefieres)
import js from "@eslint/js";
import globals from "globals";
import json from "@eslint/json";
import prettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: globals.node,
    },
    plugins: {
      prettier: eslintPluginPrettier,
    },
    extends: [
      js.configs.recommended,
      prettier, // Desactiva reglas que chocan con Prettier
    ],
    rules: {
      "prettier/prettier": ["warn"], // pon "error" si quieres forzar formato
    },
  },
  {
    files: ["**/*.json"],
    plugins: {
      json,
    },
    extends: ["plugin:json/recommended"],
  },
]);
