// @ts-check
// What the site says about a product's status, worked out from WEAO's tracker
// (https://weao.gg). Shared by the build (src/lib/status.ts), the Worker that
// serves /api/status (workers/site/index.js) and the browser script that keeps
// badges current (src/scripts/live-status.ts), so all three always agree.
// Plain JavaScript, because the Worker imports it without a build step.

export const WEAO_API = 'https://weao.gg/api/status/exploits';
export const WEAO_VERSIONS_API = 'https://weao.gg/api/versions/current';
export const WEAO_URL = 'https://weao.gg';

/** @typedef {'updated' | 'outdated' | 'issues'} ListingState */
/** @typedef {ListingState | 'partial'} State */
/** @typedef {'banwave' | 'detected' | 'clientmods' | 'hypemu' | 'unknown'} Risk */
/**
 * One WEAO entry: a product on one platform.
 * @typedef {object} Listing
 * @property {string} platform
 * @property {ListingState} state
 * @property {string} [version]
 * @property {string} [updated] When this version came out, as an ISO date.
 * @property {Risk} [risk]
 */
/**
 * @typedef {object} Status
 * @property {State} state
 * @property {Listing[]} listings
 * @property {Risk} [risk] The most serious detection warning across its listings.
 */
/**
 * Why a status shown in the browser may no longer be true: /api/status didn't
 * answer, or what it had was old.
 * @typedef {'checking' | 'unreachable' | 'old'} Staleness
 */

/** @type {Record<State, string>} */
export const STATE_LABEL = {
	updated: 'Updated',
	outdated: 'Not updated',
	issues: 'Has issues',
	partial: 'Partly updated',
};

/** @type {Record<Risk, string>} */
export const RISK_TEXT = {
	banwave: 'It may have been caught in a recent Roblox banwave.',
	detected: "It might be detected by Roblox's anti-cheat, so accounts that use it risk a ban.",
	clientmods:
		'It gets around client-modification bans, but accounts that use it can still be caught in a banwave.',
	hypemu: "It imitates Roblox's anti-cheat, but could be detected in other ways later.",
	unknown: "Whether Roblox's anti-cheat detects it is unknown right now.",
};

// Most serious first, for products listed on more than one platform.
/** @type {Risk[]} */
const RISK_ORDER = ['banwave', 'detected', 'clientmods', 'hypemu', 'unknown'];

/**
 * WEAO dates look like "11/06/2026 at 1:24 PM UTC".
 * @param {unknown} text
 * @returns {string | undefined} An ISO date, or undefined if the format changes.
 */
export function parseWeaoDate(text) {
	const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4}) at (\d{1,2}):(\d{2}) ([AP]M) UTC$/i.exec(
		typeof text === 'string' ? text.trim() : ''
	);
	if (!match) return undefined;
	const [, month, day, year, hour, minute, half] = match;
	const hours = (Number(hour) % 12) + (half.toUpperCase() === 'PM' ? 12 : 0);
	const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), hours, Number(minute)));
	return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

/**
 * Same order of precedence as WEAO's own warnings.
 * @param {Record<string, unknown>} entry
 * @returns {Risk | undefined}
 */
function riskOf(entry) {
	if (entry.possibleBanwave) return 'banwave';
	if (entry.unknown) return 'unknown';
	if (!entry.detected) return undefined;
	if (entry.hypemu) return 'hypemu';
	if (entry.clientmods) return 'clientmods';
	return 'detected';
}

/**
 * @param {Record<string, unknown>} entry
 * @returns {Listing}
 */
function toListing(entry) {
	return {
		platform: String(entry.platform ?? '').slice(0, 20),
		// WEAO shows "Issues" before anything else, then Updated or Not Updated.
		state: entry.hasIssues ? 'issues' : entry.updateStatus ? 'updated' : 'outdated',
		version: typeof entry.version === 'string' ? entry.version.slice(0, 40) : undefined,
		updated: parseWeaoDate(entry.updatedDate),
		risk: riskOf(entry),
	};
}

/**
 * @param {ListingState[]} states
 * @returns {State}
 */
function combine(states) {
	if (states.every((state) => state === states[0])) return states[0];
	if (states.includes('updated')) return 'partial';
	return states.includes('outdated') ? 'outdated' : 'issues';
}

/**
 * Each product's status, keyed by slug. Products WEAO doesn't list are left out.
 * @param {{ slug: string; weaoIds?: string[] }[]} products
 * @param {unknown} entries WEAO's response.
 * @returns {Record<string, Status>}
 */
export function summarize(products, entries) {
	/** @type {Record<string, Status>} */
	const statuses = {};
	if (!Array.isArray(entries)) return statuses;
	for (const product of products) {
		const listings = entries
			.filter((entry) => entry && product.weaoIds?.includes(entry.trackerId))
			.map(toListing);
		if (listings.length === 0) continue;
		const risks = listings.map((listing) => listing.risk);
		statuses[product.slug] = {
			state: combine(listings.map((listing) => listing.state)),
			listings,
			risk: RISK_ORDER.find((risk) => risks.includes(risk)),
		};
	}
	return statuses;
}

/**
 * @param {string[]} items
 * @param {string} [word]
 */
const joinList = (items, word = 'and') =>
	items.length < 3 ? items.join(` ${word} `) : `${items.slice(0, -1).join(', ')} ${word} ${items.at(-1)}`;

/**
 * The platforms a partly updated product works on, and the ones it doesn't yet.
 * @param {Status} status
 */
function splitPlatforms(status) {
	/** @param {(state: ListingState) => boolean} test */
	const platforms = (test) =>
		status.listings.filter((listing) => test(listing.state)).map((listing) => listing.platform);
	return { on: platforms((s) => s === 'updated'), off: platforms((s) => s !== 'updated') };
}

/**
 * The sentence that explains a status on the product's page.
 * @param {Status} status
 * @param {string} name
 */
export function statusSummary(status, name) {
	switch (status.state) {
		case 'updated':
			return `${name} is updated for the current version of Roblox.`;
		case 'outdated':
			return `${name} hasn't updated for the current version of Roblox yet, so it won't work until it does. Nothing on your device needs fixing; wait for the update.`;
		case 'issues':
			return `${name} is reported as having issues right now. Check its official Discord for news before trying fixes.`;
		case 'partial': {
			const { on, off } = splitPlatforms(status);
			return `${name} is updated on ${joinList(on)}, but not yet on ${joinList(off)}.`;
		}
	}
}

/**
 * The shorter sentence above a guide. Whoever lands there from a search wants
 * to know if it's them or the update before they try any fixes.
 * @param {Status} status
 * @param {string} name
 */
function noticeSummary(status, name) {
	switch (status.state) {
		case 'outdated':
			return `${name} isn't updated for the current Roblox yet. If it won't open, that's why; wait for the update.`;
		case 'issues':
			return `${name} is reported as having issues right now. Check its official Discord before trying fixes.`;
		case 'partial': {
			const { on, off } = splitPlatforms(status);
			return `${name} is updated on ${joinList(on)}, but not yet on ${joinList(off)}. If it won't open on ${joinList(off, 'or')}, that's why; wait for the update.`;
		}
		default:
			return statusSummary(status, name);
	}
}

/** @type {Record<Staleness, string>} */
const STALE_REASON = {
	// The page's own copy is old and the live check hasn't answered yet.
	checking: 'Showing the last known status while we check.',
	unreachable: "We couldn't reach WEAO just now.",
	// The Worker only hands out an old answer when WEAO stopped answering it.
	old: "WEAO hasn't answered in a while.",
};

/**
 * What WEAO said last, worded so it doesn't claim to be true now.
 * @param {Status} status
 * @param {Staleness} stale
 */
export function staleSummary(status, stale) {
	let known = STATE_LABEL[status.state].toLowerCase();
	if (status.state === 'partial') {
		const { on, off } = splitPlatforms(status);
		known = `updated on ${joinList(on)}, not yet on ${joinList(off)}`;
	}
	return `${STALE_REASON[stale]} Last known status: ${known}.`;
}

/** What a badge says before its state when that may be out of date: "Last known: Updated". */
export const LAST_KNOWN = 'Last known: ';

// Most urgent first: not working at all, then reported problems, then
// working on some platforms only.
/** @type {State[]} */
const WAITING_ORDER = ['outdated', 'issues', 'partial'];

/**
 * How many products are updated, and which aren't, most urgent first.
 * @param {Record<string, Status>} statuses
 */
export function tally(statuses) {
	const entries = Object.entries(statuses);
	/** @param {(state: State) => boolean} test */
	const count = (test) => entries.filter(([, status]) => test(status.state)).length;
	return {
		total: entries.length,
		updated: count((state) => state === 'updated'),
		mixed: count((state) => state === 'issues' || state === 'partial'),
		outdated: count((state) => state === 'outdated'),
		/** Slugs of every product that isn't fully updated. */
		waiting: entries
			.filter(([, status]) => status.state !== 'updated')
			.sort(
				([a, x], [b, y]) =>
					WAITING_ORDER.indexOf(x.state) - WAITING_ORDER.indexOf(y.state) || a.localeCompare(b)
			)
			.map(([slug]) => slug),
	};
}

/**
 * "17 updated · 1 partly · 8 not updated", so the home page's meter isn't
 * color alone. Counts of zero are left out, like their part of the meter.
 * @param {{ updated: number; mixed: number; outdated: number }} counts
 */
export function tallyLine({ updated, mixed, outdated }) {
	return /** @type {[number, string][]} */ ([
		[updated, 'updated'],
		[mixed, 'partly updated'],
		[outdated, 'not updated'],
	])
		.filter(([count]) => count > 0)
		.map(([count, label]) => `${count} ${label}`)
		.join(' · ');
}

/** The platforms WEAO reports Roblox versions for, in the order the site lists them. */
export const ROBLOX_PLATFORMS = ['Windows', 'Mac', 'Android', 'iOS'];

/**
 * When Roblox last updated on each platform, from WEAO's current versions.
 * @param {unknown} body WEAO's response.
 * @returns {Record<string, string>} ISO dates by platform. Empty if WEAO changes its format.
 */
export function robloxUpdates(body) {
	/** @type {Record<string, string>} */
	const updates = {};
	if (!body || typeof body !== 'object') return updates;
	for (const platform of ROBLOX_PLATFORMS) {
		const seconds = /** @type {Record<string, any>} */ (body)[`${platform}Response`]?.timestamp;
		if (typeof seconds !== 'number' || !Number.isFinite(seconds)) continue;
		updates[platform] = new Date(seconds * 1000).toISOString();
	}
	return updates;
}

/**
 * "Nov 6", with the year added when it isn't this year.
 * @param {string} iso
 */
export function shortDate(iso) {
	const date = new Date(iso);
	const sameYear = date.getUTCFullYear() === new Date().getUTCFullYear();
	return date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: sameYear ? undefined : 'numeric',
		timeZone: 'UTC',
	});
}

/**
 * "4 min ago", for when a status was checked.
 * @param {string} iso
 * @param {number} now
 */
export function ago(iso, now) {
	const minutes = Math.floor((now - Date.parse(iso)) / 60_000);
	if (!(minutes >= 1)) return 'just now';
	if (minutes < 60) return `${minutes} min ago`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
	const days = Math.floor(hours / 24);
	return `${days} ${days === 1 ? 'day' : 'days'} ago`;
}

/**
 * "Version 2.6.1 · released Nov 6", from what WEAO knows about a listing.
 * Not "updated Nov 6": next to an "Updated" badge in December, that reads as
 * if the two disagree.
 * @param {Listing} listing
 */
export function versionLine(listing) {
	const parts = [];
	if (listing.version) parts.push(`Version ${listing.version.replace(/^v(?=\d)/i, '')}`);
	if (listing.updated) parts.push(`released ${shortDate(listing.updated)}`);
	return parts.join(' · ');
}

/** @param {string} text */
const escapeHtml = (text) =>
	text.replace(
		/[&<>"']/g,
		(char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char
	);

/**
 * A status badge, the same markup StatusBadge.astro renders.
 * @param {State} state
 * @param {Staleness} [stale]
 */
export function badgeHtml(state, stale) {
	return `<span class="it-status" data-state="${state}"${stale ? ` data-stale="${stale}"` : ''}><span class="it-status-dot" aria-hidden="true"></span><span><span data-known>${stale ? LAST_KNOWN : ''}</span><span>${STATE_LABEL[state]}</span></span></span>`;
}

/**
 * "checked Dec 20". The browser rewrites it as "checked 4 min ago" (see
 * live-status.ts); the build can't, since the page is read long after.
 * @param {string} iso
 */
export function checkedHtml(iso) {
	return `checked <time data-ago datetime="${escapeHtml(iso)}">${escapeHtml(shortDate(iso))}</time>`;
}

/**
 * The inside of the status panel on a product's page. Rendered at build time
 * and again in the browser when /api/status has something newer. Everything
 * from WEAO is escaped, since it's text from another site.
 * @param {Status} status
 * @param {string} name
 * @param {{ checked?: string; stale?: Staleness }} [when] When WEAO said this, and whether that's too long ago to call it current.
 */
export function statusPanelHtml(status, name, { checked, stale } = {}) {
	const single = status.listings.length === 1 ? versionLine(status.listings[0]) : '';
	const rows =
		status.listings.length > 1
			? `<ul class="status-listings" role="list">${status.listings
					.map(
						(listing) =>
							`<li><span class="status-platform">${escapeHtml(listing.platform)}</span>${badgeHtml(listing.state, stale)}<span class="it-meta">${escapeHtml(versionLine(listing))}</span></li>`
					)
					.join('')}</ul>`
			: '';
	const source = [
		single && escapeHtml(single),
		`Status from <a href="${WEAO_URL}" rel="noopener noreferrer nofollow" target="_blank">WEAO</a>`,
		checked && checkedHtml(checked),
	];
	return [
		`<p class="status-summary">${escapeHtml(stale ? staleSummary(status, stale) : statusSummary(status, name))}</p>`,
		status.risk ? `<p class="status-risk">${escapeHtml(RISK_TEXT[status.risk])}</p>` : '',
		rows,
		`<p class="status-source it-meta">${source.filter(Boolean).join(' · ')}</p>`,
	].join('');
}

/**
 * The slim notice above a guide: one sentence and a link to the product's
 * page. Shown only while the product isn't fully updated.
 * @param {Status} status
 * @param {string} name
 * @param {string} href The product's page.
 * @param {Staleness} [stale]
 */
export function statusNoticeHtml(status, name, href, stale) {
	const text = stale
		? `${staleSummary(status, stale)}${status.state === 'updated' ? '' : ` If ${name} won't open, that may be why.`}`
		: noticeSummary(status, name);
	return `<p>${escapeHtml(text)} <a href="${escapeHtml(href)}">Status details</a></p>`;
}
