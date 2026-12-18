import { marked } from 'marked';

const files = import.meta.glob('/src/content/news/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

marked.setOptions({ gfm: true, breaks: false });

function parseFrontmatter(raw) {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	if (!match) return { data: {}, content: raw };

	const data = {};
	for (const line of match[1].split(/\r?\n/)) {
		const index = line.indexOf(':');
		if (index === -1) continue;

		const key = line.slice(0, index).trim();
		let value = line.slice(index + 1).trim();

		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1);
		}

		if (value === 'true') value = true;
		else if (value === 'false') value = false;

		data[key] = value;
	}

	return { data, content: raw.slice(match[0].length) };
}

function toDateString(value) {
	if (value instanceof Date) return value.toISOString().slice(0, 10);
	return String(value ?? '').slice(0, 10);
}

function readingTime(markdown) {
	const words = markdown
		.replace(/[#>*`\-[\]()!]/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}

function parsePost(path, raw) {
	const { data, content } = parseFrontmatter(raw);
	const slug = path.split('/').pop().replace(/\.md$/, '');
	const html = marked.parse(content);

	return {
		slug,
		title: data.title ?? slug,
		date: toDateString(data.date),
		category: data.category ?? 'News',
		excerpt: data.excerpt ?? '',
		image: data.image ?? '',
		imageAlt: data.imageAlt ?? data.title ?? '',
		author: data.author ?? 'Hardline Games',
		featured: Boolean(data.featured),
		readingTime: readingTime(content),
		html
	};
}

export const posts = Object.entries(files)
	.map(([path, raw]) => parsePost(path, raw))
	.sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug) {
	return posts.find((post) => post.slug === slug);
}

export function formatDate(date) {
	return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC'
	});
}
