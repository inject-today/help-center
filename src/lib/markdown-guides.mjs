// Tidies the Markdown that guides are commonly written in, so every guide
// renders the same way without anyone having to hand-edit it:
//
// - Guides that start their sections at ### (Symptom, Cause, Fix…) are lifted
//   to ## so the headings carry real weight and appear in "On this page".
// - A "**Verification:** …" line becomes its own paragraph at the end of its
//   step, marked `.verify`, instead of running on from the last bullet.
// - Typed arrows (->) become real arrows (→) outside code, so they can't break
//   across lines as "-" and ">".

const VERIFY_LABEL = /^(verification|verify|expected result|result|check)\s*:?\s*$/i;

function textOf(node) {
	if (node.type === 'text' || node.type === 'inlineCode') return node.value;
	return (node.children ?? []).map(textOf).join('');
}

function walk(node, ancestors, visit) {
	visit(node, ancestors);
	if (!node.children) return;
	// Copy: visitors may insert siblings after the current node.
	for (const child of [...node.children]) walk(child, [...ancestors, node], visit);
}

function liftHeadings(tree) {
	const headings = tree.children.filter((n) => n.type === 'heading');
	if (headings.length === 0) return;
	const shallowest = Math.min(...headings.map((h) => h.depth));
	if (shallowest <= 2) return;
	const shift = shallowest - 2;
	walk(tree, [], (node) => {
		if (node.type === 'heading') node.depth = Math.max(2, node.depth - shift);
	});
}

function markVerify(paragraph) {
	paragraph.data ??= {};
	paragraph.data.hProperties = { ...paragraph.data.hProperties, className: ['verify'] };
}

function splitVerification(tree) {
	walk(tree, [], (node, ancestors) => {
		if (node.type !== 'paragraph') return;
		const at = node.children.findIndex((c) => c.type === 'strong' && VERIFY_LABEL.test(textOf(c)));
		if (at === -1) return;

		const parent = ancestors.at(-1);
		let verify = node;
		if (at > 0) {
			// Split "…last bullet text<br>**Verification:** …" into two paragraphs.
			const before = node.children.slice(0, at);
			while (before.length && (before.at(-1).type === 'break' || /^\s*$/.test(before.at(-1).value ?? 'x'))) {
				before.pop();
			}
			const last = before.at(-1);
			if (last?.type === 'text') last.value = last.value.replace(/\s+$/, '');
			verify = { type: 'paragraph', children: node.children.slice(at) };
			node.children = before;
			parent.children.splice(parent.children.indexOf(node) + 1, 0, verify);
		}
		markVerify(verify);

		// Inside a nested bullet of a numbered step, move it out to the end of
		// the step so it reads as the result of the whole step.
		const item = ancestors.at(-1);
		const list = ancestors.at(-2);
		const step = ancestors.at(-3);
		if (
			item?.type === 'listItem' &&
			list?.type === 'list' &&
			step?.type === 'listItem' &&
			list.children.at(-1) === item &&
			item.children.at(-1) === verify
		) {
			item.children.pop();
			if (node !== verify && node.children.length === 0) item.children.splice(item.children.indexOf(node), 1);
			step.children.splice(step.children.indexOf(list) + 1, 0, verify);
		}
	});
}

// In a "tight" list (no blank lines between steps) paragraphs render without
// <p> tags, which would drop the .verify class; a step that has a check is
// rendered as a loose list instead.
function loosenChecked(tree) {
	walk(tree, [], (node, ancestors) => {
		if (node.type !== 'paragraph' || !node.data?.hProperties?.className?.includes('verify')) return;
		for (const ancestor of ancestors) {
			if (ancestor.type === 'list' || ancestor.type === 'listItem') ancestor.spread = true;
		}
	});
}

function realArrows(tree) {
	walk(tree, [], (node, ancestors) => {
		if (node.type !== 'text') return;
		if (ancestors.some((a) => a.type === 'link' && /->/.test(a.url ?? ''))) return;
		// A no-break space keeps the arrow on the same line as the step before it.
		node.value = node.value.replace(/\s-+>(?=\s|$)/g, '\u00a0→').replace(/\s<-+(?=\s)/g, '\u00a0←');
	});
}

// A numbered step that opens with its title in bold ("1. **Reinstall Roblox**")
// gets .step-lead, so every step title is set the same way whether or not the
// author put a line break after it.
function markStepTitles(tree) {
	walk(tree, [], (node) => {
		if (node.type !== 'list' || !node.ordered) return;
		for (const item of node.children) {
			const first = item.children?.[0];
			if (first?.type !== 'paragraph' || first.children[0]?.type !== 'strong') continue;
			// Only a title on its own line: "**Open Settings** and click…" is a sentence.
			const rest = first.children.slice(1).filter((n) => !(n.type === 'text' && /^\s*$/.test(n.value)));
			if (rest.length > 0 && rest[0].type !== 'break') continue;
			first.data ??= {};
			first.data.hProperties = { ...first.data.hProperties, className: ['step-lead'] };
			item.spread = true;
			node.spread = true;
		}
	});
}

// Short codes without spaces (a key like LUCID-XXXX-XXXX, a channel name)
// read as one token, so they shouldn't break at their hyphens.
function keepCodesWhole(tree) {
	walk(tree, [], (node) => {
		if (node.type !== 'inlineCode' || /\s/.test(node.value) || node.value.length > 32) return;
		node.data ??= {};
		node.data.hProperties = { ...node.data.hProperties, className: ['nowrap'] };
	});
}

export function tidyGuide(tree) {
	liftHeadings(tree);
	splitVerification(tree);
	loosenChecked(tree);
	markStepTitles(tree);
	keepCodesWhole(tree);
	realArrows(tree);
}

// Sätteri (Astro's Markdown processor) hands plugins a lazy, read-only tree,
// so copy it into plain objects, tidy the copy and swap it in. `name` and
// `attributes` belong to directives: without them :::caution loses its box.
const FIELDS = ['type', 'value', 'depth', 'ordered', 'start', 'spread', 'checked', 'url', 'title', 'alt', 'lang', 'meta', 'identifier', 'label', 'referenceType', 'align', 'name', 'attributes', 'data'];
function plain(node) {
	const copy = {};
	for (const key of FIELDS) {
		const value = node[key];
		if (value !== undefined) copy[key] = value !== null && typeof value === 'object' ? structuredClone(value) : value;
	}
	if (node.children) copy.children = [...node.children].map(plain);
	return copy;
}

export const guidesPlugin = {
	name: 'inject-today-guides',
	before(root, ctx) {
		// MDX trees carry JSX nodes this copy doesn't know about; guides are plain Markdown.
		if (ctx.sourceFormat !== 'markdown') return;
		const tree = plain(root);
		tidyGuide(tree);
		ctx.replaceNode(root, tree);
	},
};
