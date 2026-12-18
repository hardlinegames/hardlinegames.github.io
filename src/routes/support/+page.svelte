<script>
	import {
		ArrowRight,
		ArrowUpRight,
		ChevronDown,
		CircleCheck,
		Download,
		FolderOpen,
		HardDrive,
		Info,
		Laptop,
		RefreshCw,
		Settings,
		WifiOff
	} from '@lucide/svelte';

	const topics = [
		{
			icon: Download,
			title: 'Download & install',
			text: 'Pick your Mac type, download the file and open Donote in three steps.',
			href: '/download/',
			linkLabel: 'Go to download'
		},
		{
			icon: Settings,
			title: 'First start on macOS',
			text: 'macOS blocks the app because the builds are not notarized. Here is the fix.',
			href: '#first-start',
			linkLabel: 'Read the steps'
		},
		{
			icon: WifiOff,
			title: 'Offline & your data',
			text: 'Donote works fully offline. Your workspace stays on your Mac.',
			href: '#offline',
			linkLabel: 'Read the answer'
		},
		{
			icon: HardDrive,
			title: 'Platforms & updates',
			text: 'Which systems we support today and how new versions reach you.',
			href: '#platforms',
			linkLabel: 'Read the answer'
		}
	];

	const faq = [
		{
			id: 'platforms',
			q: 'Which platforms can run Donote?',
			a: 'Donote is a macOS app. Current releases include builds for Apple Silicon (arm64) and Intel (x64). There are no Windows or Linux files in the releases yet.',
			icon: Laptop
		},
		{
			id: 'first-start',
			q: 'macOS says Donote cannot be opened. What can I do?',
			a: 'The builds are not signed and not notarized, so macOS blocks the app on the first start. Open System Settings → Privacy & Security and click Open Anyway. You can also run the command below in Terminal.',
			icon: Info,
			code: 'xattr -dr com.apple.quarantine /Applications/Donote.app'
		},
		{
			id: 'offline',
			q: 'Does Donote need an internet connection?',
			a: 'No. Donote sends no network requests and uses no cloud. Your workspace lives on your Mac. It saves every change locally and automatically, with undo and redo.',
			icon: WifiOff
		},
		{
			id: 'install',
			q: 'How do I install Donote?',
			a: 'Download the .dmg or the .zip from the download page, open the file and start Donote. The download page loads the latest release from the GitHub API.',
			icon: FolderOpen
		},
		{
			id: 'updates',
			q: 'How do I get a new version?',
			a: 'Open the download page again. It asks the GitHub API for the latest release and offers the current files. You can also open the releases page on GitHub.',
			icon: RefreshCw
		},
		{
			id: 'issues',
			q: 'Where can I report a problem or ask a question?',
			a: 'The Hardline Games organization on GitHub is the best place. The Donote releases page lists every version and its files.',
			icon: ArrowUpRight
		}
	];
</script>

<svelte:head>
	<title>Support — Hardline Games</title>
	<meta
		name="description"
		content="Help for Donote: download and install, the macOS first-start warning, offline data, platforms and updates."
	/>
</svelte:head>

<section class="page-head">
	<div class="container">
		<span class="eyebrow">Support</span>
		<h1>How can we help?</h1>
		<p>Answers for Donote: install, the first start on macOS, offline data and updates.</p>
	</div>
</section>

<section class="section topics-section">
	<div class="container">
		<div class="topics">
			{#each topics as topic}
				{@const Icon = topic.icon}
				<a class="card topic" href={topic.href}>
					<span class="topic-icon"><Icon size={21} /></span>
					<h2>{topic.title}</h2>
					<p>{topic.text}</p>
					<span class="section-link">{topic.linkLabel} <ArrowRight size={16} /></span>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section section-soft">
	<div class="container faq-wrap">
		<div class="section-head">
			<div>
				<span class="eyebrow">FAQ</span>
				<h2 class="section-title">Common questions</h2>
			</div>
			<a class="btn btn-primary" href="/download/">
				<Download size={17} />
				Download Donote
			</a>
		</div>

		<div class="faq">
			{#each faq as item}
				{@const Icon = item.icon}
				<details class="card faq-item" id={item.id}>
					<summary>
						<span class="faq-icon"><Icon size={19} /></span>
						<span class="faq-q">{item.q}</span>
						<span class="chev"><ChevronDown size={20} /></span>
					</summary>
					<div class="faq-a">
						<p>{item.a}</p>
						{#if item.code}
							<pre><code>{item.code}</code></pre>
						{/if}
						{#if item.id === 'issues'}
							<div class="faq-actions">
								<a
									class="btn btn-ghost"
									href="https://github.com/hardlinegames"
									target="_blank"
									rel="noopener noreferrer"
								>
									Open GitHub <ArrowUpRight size={16} />
								</a>
								<a
									class="btn btn-ghost"
									href="https://github.com/hardlinegames/donote/releases"
									target="_blank"
									rel="noopener noreferrer"
								>
									Donote releases <ArrowUpRight size={16} />
								</a>
							</div>
						{/if}
						{#if item.id === 'platforms'}
							<div class="faq-actions">
								<a class="btn btn-ghost" href="/download/#platforms">See download options</a>
							</div>
						{/if}
					</div>
				</details>
			{/each}
		</div>
	</div>
</section>

<section class="cta-band">
	<div class="container cta-inner">
		<div>
			<span class="eyebrow">Still stuck?</span>
			<h2>We build in public on GitHub.</h2>
			<p>Releases, source code and announcements live in the Hardline Games organization.</p>
		</div>
		<a
			class="btn btn-primary btn-lg"
			href="https://github.com/hardlinegames"
			target="_blank"
			rel="noopener noreferrer"
		>
			Hardline Games on GitHub <ArrowUpRight size={18} />
		</a>
	</div>
</section>

<style>
	.topics-section {
		padding-top: clamp(28px, 3vw, 44px);
	}

	.topics {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: clamp(1rem, 2vw, 1.4rem);
	}

	.topic {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
		padding: clamp(1.3rem, 2.4vw, 1.8rem);
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.topic:hover {
		border-color: rgba(255, 255, 255, 0.3);
		transform: translateY(-4px);
	}

	.topic-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 42px;
		height: 42px;
		border-radius: 10px;
		background: var(--accent-soft);
		color: var(--accent);
		margin-bottom: 0.5rem;
	}

	.topic h2 {
		font-size: 1.6rem;
		line-height: 1.05;
	}

	.topic p {
		color: var(--muted);
		font-size: 0.93rem;
		line-height: 1.6;
	}

	.topic .section-link {
		margin-top: auto;
		padding-top: 0.6rem;
		font-size: 0.88rem;
		color: var(--accent);
	}

	.faq {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		max-width: 920px;
	}

	.faq-item {
		scroll-margin-top: calc(var(--nav-h) + 24px);
	}

	.faq-item summary {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 1.15rem 1.35rem;
		cursor: pointer;
		list-style: none;
		font-weight: 600;
		font-size: 1.02rem;
		color: var(--text);
	}

	.faq-item summary::-webkit-details-marker {
		display: none;
	}

	.faq-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border-radius: 8px;
		background: rgba(255, 255, 255, 0.05);
		color: var(--text-2);
		flex: none;
	}

	.faq-q {
		flex: 1;
	}

	.chev {
		display: inline-flex;
		color: var(--muted);
		transition: transform 0.2s ease;
	}

	.faq-item[open] .chev {
		transform: rotate(180deg);
	}

	.faq-item[open] .faq-icon {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.faq-a {
		padding: 0 1.35rem 1.35rem 3.6rem;
		color: var(--text-2);
		font-size: 0.98rem;
		line-height: 1.75;
	}

	.faq-a pre {
		margin: 0.9rem 0 0;
		padding: 0.8rem 1rem;
		background: rgba(0, 0, 0, 0.35);
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		overflow-x: auto;
	}

	.faq-a code {
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.86rem;
	}

	.faq-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 1rem;
	}

	.cta-band {
		padding: clamp(48px, 6vw, 80px) 0;
		background:
			radial-gradient(ellipse 60% 100% at 15% 50%, rgba(255, 91, 31, 0.18), transparent 65%),
			#0e0e12;
		border-top: 1px solid var(--line);
	}

	.cta-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem 3rem;
		flex-wrap: wrap;
	}

	.cta-inner h2 {
		margin-top: 0.5rem;
		font-size: clamp(2rem, 4vw, 3.2rem);
	}

	.cta-inner p {
		margin-top: 0.9rem;
		max-width: 540px;
		color: var(--muted);
	}

	@media (max-width: 1000px) {
		.topics {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 600px) {
		.topics {
			grid-template-columns: 1fr;
		}

		.faq-a {
			padding-left: 1.35rem;
		}
	}
</style>
