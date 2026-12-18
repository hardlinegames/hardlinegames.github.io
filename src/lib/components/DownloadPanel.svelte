<script>
	import { onMount } from 'svelte';
	import {
		Check,
		CircleAlert,
		Cpu,
		Download,
		FileArchive,
		Info,
		Laptop,
		LoaderCircle,
		Monitor,
		RefreshCw,
		Terminal
	} from '@lucide/svelte';
	import {
		MAC_ARCH_OPTIONS,
		MAC_FORMAT_OPTIONS,
		OS_OPTIONS,
		RELEASES_URL,
		detectOS,
		fetchLatestRelease,
		formatBytes,
		formatReleaseDate,
		pickAsset
	} from '$lib/download.js';

	let status = $state('loading');
	let release = $state(null);
	let error = $state('');
	let fromCache = $state(false);

	let os = $state('mac');
	let arch = $state('arm64');
	let format = $state('dmg');
	let detected = $state(null);

	let loadId = 0;

	async function load() {
		const id = ++loadId;
		status = 'loading';
		error = '';
		try {
			const result = await fetchLatestRelease();
			if (id !== loadId) return;
			release = result.release;
			fromCache = result.cached;
			status = 'ready';
		} catch (err) {
			if (id !== loadId) return;
			error = err?.message || 'Could not load the latest release.';
			status = 'error';
		}
	}

	onMount(() => {
		const found = detectOS();
		detected = found;
		if (found) os = found;
		load();
	});

	const asset = $derived(release ? pickAsset(release.assets, os, arch, format) : null);
	const osLabel = $derived(OS_OPTIONS.find((option) => option.id === os)?.label ?? '');
	const archLabel = $derived(MAC_ARCH_OPTIONS.find((option) => option.id === arch)?.label ?? '');

	function chooseOS(id) {
		os = id;
	}

	const osIcons = { mac: Laptop, win: Monitor, linux: Terminal };
</script>

<div class="panel card">
	<div class="panel-head">
		<div>
			<span class="eyebrow">Donote for desktop</span>
			<h2>Download Donote</h2>
		</div>
		{#if status === 'ready' && release}
			<div class="version">
				<span class="chip chip-ghost">Latest release</span>
				<span class="version-text">
					<strong>{release.tag}</strong>
					{#if release.publishedAt} · {formatReleaseDate(release.publishedAt)}{/if}
				</span>
			</div>
		{/if}
	</div>

	<div class="panel-body">
		<div class="controls">
			<div class="field">
				<span class="label" id="os-label">Your operating system</span>
				<div class="segmented" role="group" aria-labelledby="os-label">
					{#each OS_OPTIONS as option}
						{@const Icon = osIcons[option.id]}
						<button
							type="button"
							class:active={os === option.id}
							aria-pressed={os === option.id}
							onclick={() => chooseOS(option.id)}
						>
							<Icon size={17} />
							{option.label}
						</button>
					{/each}
				</div>
				<p class="hint">
					{#if detected}
						<Check size={14} /> We detected {osLabel} on this device. You can change it.
					{:else}
						<Info size={14} /> We could not detect your system. Please choose one.
					{/if}
				</p>
			</div>

			{#if os === 'mac'}
				<div class="field">
					<span class="label" id="arch-label">Mac type</span>
					<div class="segmented" role="group" aria-labelledby="arch-label">
						{#each MAC_ARCH_OPTIONS as option}
							<button
								type="button"
								class:active={arch === option.id}
								aria-pressed={arch === option.id}
								onclick={() => (arch = option.id)}
							>
								<Cpu size={16} />
								{option.label}
							</button>
						{/each}
					</div>
					<p class="hint">
						<Info size={14} /> Not sure? Open the Apple menu → About This Mac → Chip or Processor.
					</p>
				</div>

				<div class="field">
					<span class="label" id="format-label">File type</span>
					<div class="segmented" role="group" aria-labelledby="format-label">
						{#each MAC_FORMAT_OPTIONS as option}
							<button
								type="button"
								class:active={format === option.id}
								aria-pressed={format === option.id}
								onclick={() => (format = option.id)}
							>
								<FileArchive size={16} />
								{option.label}
							</button>
						{/each}
					</div>
					<p class="hint">
						<Info size={14} /> The <strong>.dmg</strong> opens like a disk. The <strong>.zip</strong> is a
						plain archive.
					</p>
				</div>
			{/if}
		</div>

		<div class="summary">
			{#if status === 'loading'}
				<div class="state">
					<span class="spin"><LoaderCircle size={22} /></span>
					<div>
						<strong>Loading the latest release…</strong>
						<p>We ask the GitHub API for the current Donote version.</p>
					</div>
				</div>
			{:else if status === 'error'}
				<div class="state error">
					<CircleAlert size={22} />
					<div>
						<strong>Could not load the release</strong>
						<p>{error}</p>
						<div class="state-actions">
							<button class="btn btn-ghost" type="button" onclick={load}>
								<RefreshCw size={16} />
								Try again
							</button>
							<a class="btn btn-ghost" href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
								Open releases on GitHub
							</a>
						</div>
					</div>
				</div>
			{:else if asset}
				<div class="ready">
					<span class="ready-label">Your download</span>
					<h3>{release.tag} · {os === 'mac' ? `macOS ${archLabel}` : osLabel}</h3>
					<p class="file">
						<FileArchive size={16} />
						<span>{asset.name}</span>
						<span class="size">{formatBytes(asset.size)}</span>
					</p>
					<a class="btn btn-primary btn-lg download-btn" href={asset.url} rel="noopener">
						<Download size={18} />
						Download for {osLabel}
					</a>
					<p class="small">
						The file comes from GitHub Releases. The page loads the latest version each time.
						{#if fromCache}(Loaded from your session cache.){/if}
					</p>
				</div>
			{:else}
				<div class="state unavailable">
					<CircleAlert size={22} />
					<div>
						<strong>Donote for {osLabel} is not available yet</strong>
						<p>
							Current releases include macOS builds for Apple Silicon and Intel only. Check the
							releases page for new platforms.
						</p>
						<div class="state-actions">
							<a class="btn btn-primary" href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
								See all releases
							</a>
							<a class="btn btn-ghost" href="/support/#platforms">Read support</a>
						</div>
					</div>
				</div>
			{/if}

			<div class="note">
				<Info size={16} />
				<p>
					The builds are not signed and not notarized. On the first start, macOS will block the app.
					Open <strong>System Settings → Privacy &amp; Security</strong> and click
					<strong>Open Anyway</strong>.
					<a href="/support/#first-start">More help</a>
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.panel {
		overflow: hidden;
		background: linear-gradient(180deg, var(--bg-card), var(--bg-soft));
	}

	.panel-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 2rem;
		flex-wrap: wrap;
		padding: clamp(1.4rem, 3vw, 2.2rem) clamp(1.3rem, 3vw, 2.4rem);
		border-bottom: 1px solid var(--line);
	}

	h2 {
		font-size: clamp(2rem, 3.6vw, 2.8rem);
		margin-top: 0.4rem;
	}

	.version {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.version-text {
		font-size: 0.88rem;
		color: var(--muted);
	}

	.version-text strong {
		color: var(--text);
		font-weight: 600;
	}

	.panel-body {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
	}

	.controls {
		display: flex;
		flex-direction: column;
		gap: 1.7rem;
		padding: clamp(1.4rem, 3vw, 2.4rem);
		border-right: 1px solid var(--line);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.label {
		font-weight: 600;
		font-size: 0.86rem;
		letter-spacing: 0.02em;
		color: var(--text);
	}

	.segmented {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.segmented button {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.62rem 0.95rem;
		font-weight: 500;
		font-size: 0.92rem;
		color: var(--text-2);
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		cursor: pointer;
		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	.segmented button:hover {
		border-color: var(--line-strong);
		color: var(--text);
	}

	.segmented button.active {
		background: #ffffff;
		border-color: #ffffff;
		color: #0b0b0e;
		font-weight: 600;
	}

	.hint {
		display: flex;
		align-items: flex-start;
		gap: 0.4rem;
		font-size: 0.85rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.hint :global(svg) {
		margin-top: 0.15rem;
	}

	.hint strong {
		color: var(--text-2);
		font-weight: 600;
	}

	.summary {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.6rem;
		padding: clamp(1.4rem, 3vw, 2.4rem);
		background: rgba(255, 255, 255, 0.015);
	}

	.state {
		display: flex;
		gap: 0.9rem;
		color: var(--text-2);
	}

	.state :global(svg) {
		margin-top: 0.15rem;
		color: var(--muted);
	}

	.state strong {
		display: block;
		font-size: 1rem;
		color: var(--text);
		margin-bottom: 0.25rem;
	}

	.state p {
		font-size: 0.92rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.state.error :global(svg),
	.state.unavailable :global(svg) {
		color: var(--accent);
	}

	.state-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 1rem;
	}

	.spin {
		display: inline-flex;
		margin-top: 0.15rem;
		animation: spin 0.9s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.ready {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.ready-label {
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.ready h3 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		margin: 0.45rem 0 0.9rem;
	}

	.file {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.45rem;
		padding: 0.65rem 0.85rem;
		width: 100%;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		background: rgba(0, 0, 0, 0.25);
		font-size: 0.9rem;
		color: var(--text-2);
		word-break: break-all;
	}

	.file .size {
		margin-left: auto;
		color: var(--muted);
		white-space: nowrap;
	}

	.download-btn {
		margin-top: 1.2rem;
		width: 100%;
	}

	.small {
		margin-top: 0.75rem;
		font-size: 0.82rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.note {
		display: flex;
		gap: 0.6rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--line);
		font-size: 0.86rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.note :global(svg) {
		margin-top: 0.2rem;
		color: var(--text-2);
	}

	.note strong {
		color: var(--text-2);
		font-weight: 600;
	}

	.note a {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	@media (max-width: 860px) {
		.panel-body {
			grid-template-columns: 1fr;
		}

		.controls {
			border-right: 0;
			border-bottom: 1px solid var(--line);
		}
	}
</style>
