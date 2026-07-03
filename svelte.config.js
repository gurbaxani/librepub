import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: true
	},
	kit: {
		adapter: adapter({
			fallback: '200.html'
		}),
		prerender: {
			handleHttpError: 'warn'
		}
	},
	preprocess: mdsvex({ extensions: ['.svx', '.md'] }),
	extensions: ['.svelte', '.svx', '.md']
};

export default config;
