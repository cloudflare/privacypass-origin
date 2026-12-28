import cloudflare from '@cloudflare/oxlint-config/vite-plus';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: {
		semi: true,
		printWidth: 100,
		singleQuote: true,
		quoteProps: 'consistent',
		trailingComma: 'es5',
		arrowParens: 'avoid',
		useTabs: true,
		tabWidth: 2,
		sortPackageJson: false,
		// Same scope as before: root JSON files and the JavaScript and TypeScript sources.
		ignorePatterns: ['dist/**', '**/*.{md,toml,yaml,yml}'],
	},
	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		ignorePatterns: [...cloudflare.ignorePatterns, 'dist/**'],
		rules: {
			// `replaceAll` is ES2021; tsconfig.json sets `lib` to ES2020.
			'unicorn/prefer-string-replace-all': 'off',

			// Rules this project already enforced that are not in the preset.
			'eslint/no-inner-declarations': 'error',
			'eslint/no-unused-vars': ['error', { args: 'after-used', argsIgnorePattern: '^_' }],
			'typescript/no-require-imports': 'error',
			'typescript/no-this-alias': 'error',
			'typescript/no-unsafe-function-type': 'error',
			'typescript/no-wrapper-object-types': 'error',
		},
	},
});
