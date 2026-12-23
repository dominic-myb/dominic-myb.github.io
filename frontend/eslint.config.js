import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

const localPlugin = {
  rules: {
    'single-quote-imports': {
      meta: {
        type: 'layout',
        docs: {
          description: 'Enforce single quotes in import paths',
        },
        fixable: 'code',
        schema: [],
        messages: {
          useSingleQuotes: 'Use single quotes in imports.',
        },
      },
      create(context) {
        function checkSource(source) {
          if (
            source &&
            source.type === 'Literal' &&
            typeof source.raw === 'string' &&
            source.raw.startsWith('"')
          ) {
            const escaped = String(source.value)
              .replace(/\\/g, '\\\\')
              .replace(/'/g, "\\'")
            context.report({
              node: source,
              messageId: 'useSingleQuotes',
              fix(fixer) {
                return fixer.replaceText(source, `'${escaped}'`)
              },
            })
          }
        }

        return {
          ImportDeclaration(node) {
            checkSource(node.source)
          },
          ImportExpression(node) {
            checkSource(node.source)
          },
        }
      },
    },
  },
}

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      local: localPlugin,
    },
    rules: {
      'local/single-quote-imports': 'error',
    },
    languageOptions: {
      globals: globals.browser,
    },
  },
])
