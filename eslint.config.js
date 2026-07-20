// eslint.config.js

const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');
const unusedImports = require('eslint-plugin-unused-imports');
const importPlugin = require('eslint-plugin-import');

module.exports = tseslint.config(
  {
    ignores: [
      'dist/**',
      'coverage/**',
      '.angular/**'
    ]
  },

  {
    files: ['**/*.ts'],

    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended
    ],

    processor: angular.processInlineTemplates,

    plugins: {
      prettier,
      'unused-imports': unusedImports,
      import: importPlugin
    },

    rules: {
      '@angular-eslint/prefer-standalone': 'off',
      '@angular-eslint/component-class-suffix': [
        'error',
        {
          suffixes: ['Component']
        }
      ],

      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app', // Prefix project name
          style: 'kebab-case'
        }
      ],

      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase'
        }
      ],

      'no-console': 'error',

      'unused-imports/no-unused-imports': 'warn',

      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_'
        }
      ],

      'import/newline-after-import': [
        'error',
        {
          count: 1
        }
      ],

      'prettier/prettier': 'off'
    }
  },

  {
    files: ['**/*.html'],

    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility
    ],

    rules: {
      '@angular-eslint/template/button-has-type': 'error',
      '@angular-eslint/template/no-duplicate-attributes': 'error',

      '@angular-eslint/template/attributes-order': [
        'error',
        {
          alphabetical: false,
           order: [
              "STRUCTURAL_DIRECTIVE", // e.g. `*ngIf="true"`, `*ngFor="let item of items"`
              "TEMPLATE_REFERENCE", // e.g. `<input #inputRef>`
              "ATTRIBUTE_BINDING", // e.g. `<input required>`, `id="3"`
              "INPUT_BINDING", // e.g. `[id]="3"`, `[attr.colspan]="colspan"`, [style.width.%]="100",
                              //  [@triggerName]="expression", `bind-id="handleChange()"`
              "TWO_WAY_BINDING", // e.g. `[(id)]="id"`, `bindon-id="id"
              "OUTPUT_BINDING" // e.g. `(idChange)="handleChange()"`, `on-id="handleChange()"`
            ]
        }
      ]
    }
  },

  prettierConfig
);