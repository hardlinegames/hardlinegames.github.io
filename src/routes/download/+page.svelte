<script>
	import DownloadPanel from '$lib/components/DownloadPanel.svelte';
	import {
		ArrowRight,
		ArrowUpRight,
		Check,
		Download,
		FolderOpen,
		Info,
		Laptop,
		Settings,
		Terminal
	} from '@lucide/svelte';

	const steps = [
		{
			icon: Download,
			label: 'Step 1',
			title: 'Pick your build',
			text: 'Choose macOS Apple Silicon or Intel, then the .dmg or the .zip file. The panel loads the current release from GitHub.'
		},
		{
			icon: FolderOpen,
			label: 'Step 2',
			title: 'Open Donote',
			text: 'Open the downloaded .dmg file and start Donote from the mounted disk. If you picked the .zip, unpack it first.'
		},
		{
			icon: Settings,
			label: 'Step 3',
			title: 'Allow the first start',
			text: 'The builds are not signed and not notarized. If macOS blocks the app, open System Settings → Privacy & Security and click Open Anyway.'
		}
	];

	const platforms = [
		{ name: 'macOS · Apple Silicon (arm64)', available: true, note: 'Available as .dmg and .zip' },
		{ name: 'macOS · Intel (x64)', available: true, note: 'Available as .dmg and .zip' },
		{ name: 'Windows', available: false, note: 'No release asset yet' },
		{ name: 'Linux', available: false, note: 'No release asset yet' }
	];
</script>

<svelte:head>
	<title>Download Donote — Hardline Games</title>
	<meta
		name="description"
		content="Download Donote, the offline idea workspace for game developers. Choose macOS Apple Silicon or Intel. The page loads the latest release from GitHub."
	/>
</svelte:head>

<section class="page-head">
	<div class="container">
		<span class="eyebrow">Download</span>
		<h1>Get Donote</h1>
		<p>
			The idea workspace for game developers, made by Hardline Central. Out now for macOS on Apple
			Silicon and Intel.
		</p>
	</div>
</section>

<section class="section download-section">
	<div class="container">
		<DownloadPanel />

		<div class="links-row">
			<a
				class="section-link"
				href="https://github.com/hardlinegames/donote/releases"
				target="_blank"
				rel="noopener noreferrer"
			>
				All releases on GitHub <ArrowUpRight size={16} />
			</a>
			<a class="section-link" href="/support/#first-start">
				First start help <ArrowRight size={16} />
			</a>
			<a class="section-link" href="/games/donote/">
				About Donote <ArrowRight size={16} />
			</a>
		</div>
	</div>
</section>

<section class="section section-soft">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Setup</span>
				<h2 class="section-title">How to install Donote</h2>
				<p>Donote is a macOS desktop app. You do not need an account.</p>
			</div>
		</div>

		<div class="steps">
			{#each steps as step}
				{@const Icon = step.icon}
				<article class="step">
					<span class="step-icon"><Icon size={20} /></span>
					<span class="step-label">{step.label}</span>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
				</article>
			{/each}
		</div>

		<div class="note card">
			<div class="note-copy">
				<span class="note-title"><Info size={17} /> macOS blocks the app on the first start</span>
				<p>
					Donote builds are not signed and not notarized. Open <strong>System Settings → Privacy &amp;
					Security</strong> and click <strong>Open Anyway</strong>. You can also run this command in
					Terminal:
				</p>
				<pre><code>xattr -dr com.apple.quarantine /Applications/Donote.app</code></pre>
			</div>
			<div class="note-icon" aria-hidden="true"><Terminal size={42} /></div>
		</div>
	</div>
</section>

<section class="section" id="platforms">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Platforms</span>
				<h2 class="section-title">What we ship today</h2>
				<p>These are the platforms with files in the current Donote releases.</p>
			</div>
			<a class="section-link" href="/support/#platforms">Platform support <ArrowRight size={16} /></a>
		</div>

		<ul class="platforms">
			{#each platforms as platform}
				<li class="card platform">
					<span class="platform-icon" class:on={platform.available}>
						<Laptop size={20} />
					</span>
					<div>
						<strong>{platform.name}</strong>
						<span>{platform.note}</span>
					</div>
					<span class="status" class:on={platform.available}>
						{#if platform.available}
							<Check size={15} /> Available
						{:else}
							Not available
						{/if}
					</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.download-section {
		padding-top: clamp(28px, 3vw, 44px);
	}

	.links-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem 1.8rem;
		margin-top: 1.6rem;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.step {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		padding: clamp(1.5rem, 3vw, 2.2rem);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--bg-card);
	}

	.step-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 42px;
		height: 42px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
		margin-bottom: 1.3rem;
	}

	.step-label {
		font-weight: 600;
		font-size: 0.76rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.step h3 {
		font-size: clamp(1.6rem, 2.4vw, 2rem);
		margin: 0.45rem 0 0.65rem;
	}

	.step p {
		color: var(--muted);
		font-size: 0.96rem;
		line-height: 1.65;
	}

	.note {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		margin-top: clamp(1rem, 2vw, 1.5rem);
		padding: clamp(1.4rem, 3vw, 2.2rem);
		border-color: rgba(255, 91, 31, 0.35);
		background:
			linear-gradient(135deg, rgba(255, 91, 31, 0.08), transparent 55%),
			var(--bg-card);
	}

	.note-copy {
		flex: 1;
		min-width: 0;
		max-width: 760px;
	}

	.note-title {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 600;
		font-size: 1rem;
		color: var(--text);
		margin-bottom: 0.6rem;
	}

	.note-title :global(svg) {
		color: var(--accent);
	}

	.note p {
		color: var(--muted);
		font-size: 0.96rem;
		line-height: 1.7;
	}

	.note strong {
		color: var(--text-2);
		font-weight: 600;
	}

	.note pre {
		margin: 0.9rem 0 0;
		padding: 0.8rem 1rem;
		background: rgba(0, 0, 0, 0.35);
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		overflow-x: auto;
	}

	.note code {
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.86rem;
		color: var(--text-2);
	}

	.note-icon {
		color: rgba(255, 255, 255, 0.14);
		flex: none;
	}

	.platforms {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(0.9rem, 2vw, 1.3rem);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.platform {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1.2rem 1.4rem;
	}

	.platform-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 42px;
		height: 42px;
		border-radius: 10px;
		background: rgba(255, 255, 255, 0.05);
		color: var(--muted);
		flex: none;
	}

	.platform-icon.on {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.platform div {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.platform strong {
		font-weight: 600;
		font-size: 0.98rem;
		color: var(--text);
	}

	.platform div span {
		font-size: 0.86rem;
		color: var(--muted);
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-left: auto;
		font-weight: 600;
		font-size: 0.8rem;
		color: var(--muted);
		white-space: nowrap;
	}

	.status.on {
		color: var(--accent);
	}

	@media (max-width: 900px) {
		.steps {
			grid-template-columns: 1fr;
		}

		.platforms {
			grid-template-columns: 1fr;
		}

		.note-icon {
			display: none;
		}
	}
</style>
