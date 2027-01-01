import cloudflare from '@cloudflare/oxlint-config/vite-plus';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	// The npm scripts call these tasks.
	run: {
		tasks: {
			// Bundling does not report type errors.
			'check:types': 'vp check --no-fmt --no-lint',
			// Not cached: it reads the Git state and can create a Sentry release.
			'build:worker': {
				command: 'node scripts/cli.js build',
				dependsOn: ['check:types'],
				cache: false,
			},
		},
	},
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
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		ignorePatterns: [...cloudflare.ignorePatterns, 'dist/**'],
		rules: {
			'vite-plus/prefer-vite-plus-imports': 'error',

			// `replaceAll` is ES2021; tsconfig.json sets `lib` to ES2020.
			'unicorn/prefer-string-replace-all': 'off',

			// Rules this project already enforced that are not in the preset.
			'eslint/no-constant-condition': ['error', { checkLoops: 'all' }],
			'eslint/no-inner-declarations': 'error',
			// Oxlint ignores a `_` prefix by default. `^$` matches no name, so those are reported too.
			'eslint/no-unused-vars': [
				'error',
				{ args: 'after-used', argsIgnorePattern: '^$', varsIgnorePattern: '^$' },
			],
			'typescript/no-namespace': 'error',
			// `ban-types` also reported `{}` inside intersections such as `T & {}`.
			'typescript/no-restricted-types': [
				'error',
				{ types: { '{}': 'Use `object`, `unknown` or `Record<string, never>`.' } },
			],
			'typescript/no-require-imports': 'error',
			'typescript/no-this-alias': 'error',
			'typescript/no-unsafe-function-type': 'error',
			'typescript/no-wrapper-object-types': 'error',
		},
		overrides: [
			{
				// The preset turns this off for TypeScript in an override, so it is restored in one.
				files: ['**/*.ts'],
				rules: { 'eslint/no-class-assign': 'error' },
			},
		],
	},
});
