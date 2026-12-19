// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { loadProducts, validateProducts } from './scripts/lib/products.mjs';
import site from './src/data/site.json' with { type: 'json' };
import { satteri } from '@astrojs/markdown-satteri';
import { guidesPlugin } from './src/lib/markdown-guides.mjs';

const products = loadProducts();
const problems = validateProducts(products);
if (problems.length > 0) {
	throw new Error(`The product list has problems:\n- ${problems.join('\n- ')}`);
}

export default defineConfig({
	site: 'https://inject.today',
	markdown: {
		processor: satteri({ mdastPlugins: [guidesPlugin] }),
	},
	integrations: [
		starlight({
			title: 'Inject.Today',
			description: 'Community-driven help center for all things Roblox.',
			favicon: '/favicon.svg',
			head: [
				// Share card, made by `npm run social`.
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://inject.today/og.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{
					tag: 'meta',
					attrs: { property: 'og:image:alt', content: 'Inject.Today: community-driven help for all things Roblox' },
				},
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://inject.today/og.png' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				// Matches the page background, so mobile browser chrome blends in.
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#101115', media: '(prefers-color-scheme: dark)' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#f9f9fc', media: '(prefers-color-scheme: light)' } },
			],
			social: [
				{ icon: 'discord', label: 'Discord', href: site.discord },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/inject-today/help-center' },
			],
			editLink: {
				baseUrl: 'https://github.com/inject-today/help-center/edit/main/',
			},
			// Guides show when someone last verified the fix instead (see PageTitle.astro).
			lastUpdated: false,
			// Code and commands get a plain frame with a copy button, not a fake terminal title bar.
			expressiveCode: {
				defaultProps: { frame: 'code' },
			},
			credits: false,
			// Sidebars are built per product in src/routeData.ts.
			routeMiddleware: './src/routeData.ts',
			customCss: [
				'@fontsource-variable/geist',
				'@fontsource-variable/geist-mono',
				'./src/styles/custom.css',
			],
			components: {
				Head: './src/components/overrides/Head.astro',
				SiteTitle: './src/components/overrides/SiteTitle.astro',
				PageTitle: './src/components/overrides/PageTitle.astro',
				Sidebar: './src/components/overrides/Sidebar.astro',
				Footer: './src/components/overrides/Footer.astro',
				Search: './src/components/overrides/Search.astro',
			},
			plugins: [
				starlightLinksValidator({
					errorOnRelativeLinks: false,
					// Product overview pages are generated and the editor is a static
					// app, so neither is a content file the validator knows about.
					exclude: ['/admin/', ...products.map((p) => `/${p.slug}/`)],
				}),
			],
		}),
	],
});
