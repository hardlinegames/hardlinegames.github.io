export const DONOTE_REPO = 'hardlinegames/donote';
export const RELEASES_URL = `https://github.com/${DONOTE_REPO}/releases`;
export const LATEST_RELEASE_API = `https://api.github.com/repos/${DONOTE_REPO}/releases/latest`;

const CACHE_KEY = 'donote-latest-release';
const CACHE_TTL = 60 * 60 * 1000;

export const OS_OPTIONS = [
	{ id: 'mac', label: 'macOS' },
	{ id: 'win', label: 'Windows' },
	{ id: 'linux', label: 'Linux' }
];

export const MAC_ARCH_OPTIONS = [
	{ id: 'arm64', label: 'Apple Silicon' },
	{ id: 'x64', label: 'Intel' }
];

export const MAC_FORMAT_OPTIONS = [
	{ id: 'dmg', label: '.dmg' },
	{ id: 'zip', label: '.zip' }
];

/** Detect the desktop OS from the browser. Phones and tablets return null. */
export function detectOS() {
	if (typeof navigator === 'undefined') return null;

	const ua = navigator.userAgent || '';
	if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return null;
	// iPadOS reports a Mac user agent with touch support.
	if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return null;

	const dataPlatform = navigator.userAgentData?.platform || '';
	const platform = `${dataPlatform} ${navigator.platform || ''}`;

	if (/mac/i.test(platform) || /Mac OS X/i.test(ua)) return 'mac';
	if (/win/i.test(platform) || /Windows/i.test(ua)) return 'win';
	if (/linux/i.test(platform) || /Linux/i.test(ua)) return 'linux';
	return null;
}

/** Pick the release asset for the chosen OS and options. */
export function pickAsset(assets, os, arch, format) {
	if (os === 'mac') {
		const suffix = `-${arch}.${format}`.toLowerCase();
		return assets.find((asset) => asset.name.toLowerCase().endsWith(suffix)) || null;
	}
	if (os === 'win') {
		return (
			assets.find((asset) => /\.(exe|msi)$/i.test(asset.name)) ||
			assets.find((asset) => /win/i.test(asset.name)) ||
			null
		);
	}
	if (os === 'linux') {
		return (
			assets.find((asset) => /\.(AppImage|deb|rpm|tar\.gz)$/i.test(asset.name)) ||
			assets.find((asset) => /linux/i.test(asset.name)) ||
			null
		);
	}
	return null;
}

export function formatBytes(bytes) {
	if (!Number.isFinite(bytes) || bytes <= 0) return '';
	const mb = bytes / (1024 * 1024);
	if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
	return `${mb.toFixed(1)} MB`;
}

export function formatReleaseDate(iso) {
	if (!iso) return '';
	return new Date(iso).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC'
	});
}

function readCache() {
	try {
		const raw = sessionStorage.getItem(CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed?.savedAt || Date.now() - parsed.savedAt > CACHE_TTL) return null;
		return parsed.release;
	} catch {
		return null;
	}
}

function writeCache(release) {
	try {
		sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), release }));
	} catch {
		// Storage can be blocked. The panel still works without the cache.
	}
}

/** Load the latest Donote release from the GitHub API, with a one hour session cache. */
export async function fetchLatestRelease() {
	const cached = readCache();
	if (cached) return { release: cached, cached: true };

	const response = await fetch(LATEST_RELEASE_API, {
		headers: { Accept: 'application/vnd.github+json' }
	});

	if (!response.ok) {
		if (response.status === 403 || response.status === 429) {
			throw new Error('The GitHub request limit is reached. Try again later or open the releases page.');
		}
		throw new Error(`GitHub returned an error (${response.status}). Try again or open the releases page.`);
	}

	const data = await response.json();
	const release = {
		tag: data.tag_name,
		name: data.name || data.tag_name,
		publishedAt: data.published_at,
		htmlUrl: data.html_url || RELEASES_URL,
		assets: (data.assets || []).map((asset) => ({
			name: asset.name,
			size: asset.size,
			url: asset.browser_download_url
		}))
	};

	writeCache(release);
	return { release, cached: false };
}
