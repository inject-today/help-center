// Builds the sidebar per page: a product's pages only see that product's
// guides, grouped by category, instead of one sidebar listing every product.
import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';
import { guideHref, guidesByCategory } from './lib/guides';
import { productForId, productHref } from './lib/products';

type SidebarEntry = StarlightRouteData['sidebar'][number];
type SidebarLink = Extract<SidebarEntry, { type: 'link' }>;

const SITE_PAGES = [
	{ label: 'All products', href: '/' },
	{
		label: 'Contributing',
		pages: [
			{ label: 'Overview', href: '/contributing/' },
			{ label: 'How to write a guide', href: '/contributing/write-a-guide/' },
			{ label: 'Moderator handbook', href: '/contributing/moderating/' },
		],
	},
	{ label: 'Terms of Service', href: '/terms/' },
	{ label: 'Privacy Policy', href: '/privacy/' },
];

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

/** Sets the page's <title> and og:title (Starlight appends " | Inject.Today" to the title). */
function setTitle(route: StarlightRouteData, title: string, suffix = ' | Inject.Today') {
	for (const tag of route.head) {
		if (tag.tag === 'title') tag.content = `${title}${suffix}`;
		if (tag.attrs?.property === 'og:title') tag.attrs.content = title;
	}
}

function link(
	label: string,
	href: string,
	currentPath: string,
	badge?: SidebarLink['badge']
): SidebarLink {
	return { type: 'link', label, href, isCurrent: href === currentPath, badge, attrs: {} };
}

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	const currentPath = withSlash(decodeURI(context.url.pathname));
	const product = productForId(route.id);

	if (route.id === '') {
		// The home page is the site, not an article.
		for (const tag of route.head) {
			if (tag.attrs?.property === 'og:type') tag.attrs.content = 'website';
		}
		setTitle(route, 'Inject.Today: help and fixes for Roblox executors', '');
	}

	if (route.id === 'terms' || route.id === 'privacy') {
		// Nobody searches the help center for its legal pages, and their wording
		// ("Roblox", "account", "banned") crowds out real answers.
		route.entry.data.pagefind = false;
	}

	if (!product) {
		route.sidebar = SITE_PAGES.map((page) =>
			'pages' in page
				? {
						type: 'group' as const,
						label: page.label,
						collapsed: false,
						badge: undefined,
						entries: page.pages.map((p) => link(p.label, p.href, currentPath)),
					}
				: link(page.label, page.href, currentPath)
		);
		route.pagination = { prev: undefined, next: undefined };
		return;
	}

	// Search results and browser tabs should say which product a guide is for.
	const { title } = route.entry.data;
	if (route.id === product.slug) {
		setTitle(route, `${product.name} help: fixes and guides`);
	} else if (!title.toLowerCase().includes(product.name.toLowerCase())) {
		setTitle(route, `${product.name}: ${title}`);
	}

	const overview = link('Overview', productHref(product), currentPath);
	const groups = (await guidesByCategory(product)).map(({ category, guides }) => ({
		type: 'group' as const,
		label: category.label,
		collapsed: false,
		badge: undefined,
		entries: guides.map((guide) =>
			link(
				guide.data.sidebar.label ?? guide.data.title,
				guideHref(guide),
				currentPath,
				guide.data.sidebar.badge
			)
		),
	}));
	route.sidebar = [overview, ...groups];

	// Previous/next stay inside the product.
	const flat = [overview, ...groups.flatMap((g) => g.entries)];
	const index = flat.findIndex((entry) => entry.isCurrent);
	const { prev, next } = route.entry.data;
	route.pagination = {
		prev: index > 0 && prev !== false ? flat[index - 1] : undefined,
		next: index >= 0 && index < flat.length - 1 && next !== false ? flat[index + 1] : undefined,
	};
});
