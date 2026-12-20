// Pages are built with the status WEAO had at the time. This asks the site's
// Worker for the current one and updates badges, status panels and the home
// page's "Right now" board in place. If it can't, or what it gets is old, the
// page keeps what it has but calls it the last known status, so nothing on it
// claims to be current when it may not be.
import {
	LAST_KNOWN,
	STATE_LABEL,
	ago,
	shortDate,
	statusNoticeHtml,
	statusPanelHtml,
	tally,
	tallyLine,
	type Staleness,
	type State,
	type Status,
} from '../lib/weao.js';

/** Older than this, a status is shown as the last known one. */
const STALE_AFTER = 30 * 60_000;

const badges = document.querySelectorAll<HTMLElement>('[data-live-status]');
const panels = document.querySelectorAll<HTMLElement>('[data-status-panel]');
const boards = document.querySelectorAll<HTMLElement>('[data-status-board]');

let unreachable = false;
let checking = true;

/** Whether what an element shows may be out of date, from when it was checked (data-checked). */
function staleness(element: HTMLElement): Staleness | undefined {
	// Recent enough is fine even if this refresh failed; only old data gets a warning.
	if (Date.now() - Date.parse(element.dataset.checked ?? '') <= STALE_AFTER) return undefined;
	if (checking) return 'checking';
	return unreachable ? 'unreachable' : 'old';
}

function markStale(element: HTMLElement, stale: Staleness | undefined) {
	if (stale) element.dataset.stale = stale;
	else delete element.dataset.stale;
}

/** Draws a badge from its data-state. */
function drawBadge(badge: HTMLElement) {
	const state = badge.dataset.state as State | undefined;
	if (!state) return;
	const stale = staleness(badge);
	badge.querySelector('[data-known]')!.textContent = stale ? LAST_KNOWN : '';
	badge.querySelector('[data-label]')!.textContent = STATE_LABEL[state];
	badge.hidden = badge.hasAttribute('data-quiet') && state === 'updated';
	markStale(badge, stale);
}

/** Draws a product's status panel, or the notice above a guide, from its data-status. */
function drawPanel(panel: HTMLElement) {
	if (!panel.dataset.status) return;
	const status: Status = JSON.parse(panel.dataset.status);
	const name = panel.dataset.name!;
	const stale = staleness(panel);
	const focused = panel.contains(document.activeElement);
	panel.querySelector('[data-status-body]')!.innerHTML =
		panel.dataset.variant === 'notice'
			? statusNoticeHtml(status, name, panel.dataset.href!, stale)
			: statusPanelHtml(status, name, { checked: panel.dataset.checked, stale });
	// Each has one link; someone on it stays on it.
	if (focused) panel.querySelector('a')?.focus();
	panel.dataset.state = status.state;
	panel.hidden = panel.hasAttribute('data-only-problems') && status.state === 'updated';
	markStale(panel, stale);
}

/** The board's words that say "now". */
function drawBoard(board: HTMLElement) {
	const stale = staleness(board);
	board.querySelector('[data-board-title]')!.textContent = stale ? 'Last known' : 'Right now';
	board.querySelector('[data-claim]')!.textContent = stale
		? 'updated when last checked'
		: 'updated for the latest Roblox';
	markStale(board, stale);
}

/** "checked 4 min ago". */
function drawAges() {
	for (const time of document.querySelectorAll<HTMLTimeElement>('time[data-ago]')) {
		time.textContent = ago(time.dateTime, Date.now());
	}
}

/**
 * Draws whatever is out of step: everything at first, then, as the minutes
 * pass, only what has just gone stale, rather than rebuilding panels every
 * minute under someone reading or selecting them.
 */
function draw(all: boolean) {
	const due = (element: HTMLElement) => all || element.dataset.stale !== staleness(element);
	for (const badge of badges) if (due(badge)) drawBadge(badge);
	for (const panel of panels) if (due(panel)) drawPanel(panel);
	for (const board of boards) if (due(board)) drawBoard(board);
	drawAges();
}

function updateBoard(
	board: HTMLElement,
	statuses: Record<string, Status>,
	roblox: Record<string, string>,
	checked: string
) {
	const counts = tally(statuses);
	if (counts.total === 0) return;
	const max = Number(board.dataset.max);

	for (const key of ['updated', 'total'] as const) {
		board.querySelector(`[data-count="${key}"]`)!.textContent = String(counts[key]);
	}
	for (const key of ['updated', 'mixed', 'outdated'] as const) {
		const segment = board.querySelector<HTMLElement>(`[data-segment="${key}"]`)!;
		segment.style.flexGrow = String(counts[key]);
		segment.hidden = counts[key] === 0;
	}
	board.querySelector('[data-breakdown]')!.textContent = tallyLine(counts);

	const list = board.querySelector<HTMLElement>('[data-rows]')!;
	for (const row of list.querySelectorAll<HTMLElement>('[data-board-row]')) {
		const index = counts.waiting.indexOf(row.dataset.boardRow!);
		row.hidden = index < 0;
		row.toggleAttribute('data-extra', index >= max);
	}
	// Most urgent first, the same order the page was built in.
	for (const slug of counts.waiting) {
		const row = list.querySelector(`[data-board-row="${slug}"]`);
		if (row) list.append(row);
	}
	board.querySelector<HTMLElement>('[data-all-clear]')!.hidden = counts.waiting.length > 0;
	board.querySelector('[data-more-count]')!.textContent = String(Math.max(0, counts.waiting.length - max));
	board.toggleAttribute('data-has-more', counts.waiting.length > max);

	const dates = board.querySelector<HTMLElement>('[data-roblox]')!;
	for (const item of board.querySelectorAll<HTMLElement>('[data-roblox-platform]')) {
		const date = roblox[item.dataset.robloxPlatform!];
		if (!date) continue;
		const time = item.querySelector('time')!;
		time.dateTime = date;
		time.textContent = shortDate(date);
		item.hidden = false;
		dates.hidden = false;
	}
	board.toggleAttribute('data-has-details', counts.waiting.length > 0 || !dates.hidden);

	board.querySelector<HTMLTimeElement>('time[data-ago]')!.dateTime = checked;
	board.dataset.checked = checked;
	board.hidden = false;
}

/** Takes in an answer from /api/status. */
function update(statuses: Record<string, Status>, roblox: Record<string, string>, checked: string) {
	for (const badge of badges) {
		const status = statuses[badge.dataset.liveStatus!];
		if (!status) continue;
		badge.dataset.state = status.state;
		badge.dataset.checked = checked;
	}
	for (const panel of panels) {
		const status = statuses[panel.dataset.statusPanel!];
		if (!status) continue;
		panel.dataset.status = JSON.stringify(status);
		panel.dataset.checked = checked;
	}
	for (const board of boards) updateBoard(board, statuses, roblox, checked);
	draw(true);
}

if (badges.length > 0 || panels.length > 0 || boards.length > 0) {
	// The build's status may already be old; say so before the fetch answers.
	draw(true);
	fetch('/api/status', { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(4000) })
		.then((response) => (response.ok ? response.json() : Promise.reject(new Error(`${response.status}`))))
		.then((data) => {
			if (!data?.products) throw new Error('No status in the answer');
			// When the Worker last heard from WEAO, which is what "checked" means.
			const checked =
				typeof data.checked === 'string' && !Number.isNaN(Date.parse(data.checked))
					? data.checked
					: new Date().toISOString();
			checking = false;
			update(data.products, data.roblox ?? {}, checked);
		})
		.catch(() => {
			checking = false;
			unreachable = true;
			draw(true);
		});
	// "4 min ago" goes out of date by itself, and so does the status.
	setInterval(() => draw(false), 60_000);
}
