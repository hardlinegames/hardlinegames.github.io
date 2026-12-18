<script>
	import NewsCard from '$lib/components/NewsCard.svelte';
	import GameArt from '$lib/components/GameArt.svelte';
	import HeroSlider from '$lib/components/HeroSlider.svelte';
	import {
		ArrowRight,
		Download,
		FolderOpen,
		Images,
		Layers,
		Settings,
		Sparkles,
		WifiOff
	} from '@lucide/svelte';

	let { data } = $props();

	const featured = $derived(data.posts[0]);
	const rest = $derived(data.posts.slice(1, 4));

	const features = [
		{
			icon: Layers,
			title: 'Boards that work like you think',
			text: 'A free canvas with pan and zoom, a minimap, connections between cards and an inspector. Notes, text blocks and checklists live on the same board.'
		},
		{
			icon: Sparkles,
			title: 'Idea Finder',
			text: 'Six game-dev building blocks: genre, world, core mechanic, twist, look and feel, and challenge. Reroll single blocks or all of them and save the ideas you like.'
		},
		{
			icon: Images,
			title: 'Original quality, always',
			text: 'Donote copies imported images byte for byte into the media folder. A lightbox with zoom up to 500%, a 1:1 view and a download button is included.'
		},
		{
			icon: WifiOff,
			title: '100% offline',
			text: 'No network requests, no cloud, no content feed. Your workspace lives on your Mac, with autosave, undo and redo.'
		}
	];

	const steps = [
		{
			icon: Download,
			label: 'Step 1',
			title: 'Download the app',
			text: 'Choose Apple Silicon or Intel. Pick the .dmg or the .zip. The download page loads the latest release from GitHub.'
		},
		{
			icon: FolderOpen,
			label: 'Step 2',
			title: 'Open Donote',
			text: 'Open the downloaded .dmg file and start Donote from the mounted disk.'
		},
		{
			icon: Settings,
			label: 'Step 3',
			title: 'Allow the first start',
			text: 'The builds are not notarized. If macOS blocks the app, open System Settings → Privacy & Security and click Open Anyway.'
		}
	];
</script>

<svelte:head>
	<title>Hardline Games — Game Development Publisher</title>
	<meta
		name="description"
		content="Hardline Games is a game development publisher. We publish games and build them with our own teams, like Hardline Central."
	/>
</svelte:head>

<HeroSlider />

{#if featured}
	<section class="section">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Newsroom</span>
					<h2 class="section-title">Latest news</h2>
				</div>
				<a class="section-link" href="/news/">View all news <ArrowRight size={17} /></a>
			</div>

			<NewsCard post={featured} featured />

			{#if rest.length}
				<div class="grid-3 news-grid">
					{#each rest as post}
						<NewsCard {post} />
					{/each}
				</div>
			{/if}
		</div>
	</section>
{/if}

<section class="section section-soft">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Our products</span>
				<h2 class="section-title">Games &amp; tools</h2>
				<p>Everything we publish. Some of it is built by Hardline Central, our own development team.</p>
			</div>
			<a class="section-link" href="/games/">View all games <ArrowRight size={17} /></a>
		</div>

		<div class="grid-3">
			{#each data.games as game}
				<a class="card game-card" href={`/games/${game.slug}/`}>
					<div class="game-art">
						<GameArt {game} />
						<span class="chip game-status">{game.status}</span>
					</div>
					<div class="game-body">
						<h3>{game.title}</h3>
						<p>{game.excerpt}</p>
						<span class="more">View project <ArrowRight size={16} /></span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Inside Donote</span>
				<h2 class="section-title">Built for the first idea</h2>
				<p>
					Donote is the idea workspace for game developers. Collect ideas, connect them and turn
					them into something you can build.
				</p>
			</div>
			<a class="section-link" href="/games/donote/">Explore Donote <ArrowRight size={17} /></a>
		</div>

		<div class="feature-grid">
			{#each features as feature}
				{@const Icon = feature.icon}
				<article class="feature">
					<span class="feature-icon"><Icon size={22} /></span>
					<h3>{feature.title}</h3>
					<p>{feature.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section-soft">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Get started</span>
				<h2 class="section-title">How to install Donote</h2>
				<p>Three short steps from the download page to your first board.</p>
			</div>
			<a class="btn btn-primary" href="/download/">
				<Download size={17} />
				Download Donote
			</a>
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
	</div>
</section>

<section class="section">
	<div class="container studio-grid">
		<div>
			<span class="eyebrow">The studio</span>
			<h2 class="section-title">One publisher.<br />Our own teams.</h2>
			<p class="studio-copy">
				Hardline Games is a game development publisher. We publish games, and we also develop them
				ourselves through our own teams.
			</p>
			<p class="studio-copy">
				Hardline Central (formerly intensedgames) is our development team. It builds the games that
				Hardline Games publishes, like Donote.
			</p>
			<a class="btn btn-ghost" href="/studio/">About the studio <ArrowRight size={16} /></a>
		</div>

		<div class="team-cards">
			<div class="card team-card">
				<span class="team-role">Publisher</span>
				<h3>Hardline Games</h3>
				<p>Releases, campaigns, the website and the public voice of our games.</p>
			</div>
			<div class="card team-card accent">
				<span class="team-role">Developer</span>
				<h3>Hardline Central</h3>
				<p>Formerly intensedgames. Builds the games and tools we publish, like Donote.</p>
			</div>
		</div>
	</div>
</section>

<section class="cta-band">
	<div class="container cta-inner">
		<div>
			<span class="eyebrow">Available now</span>
			<h2>Your next idea starts here.</h2>
		</div>
		<div class="cta-actions">
			<a class="btn btn-primary btn-lg" href="/download/">
				<Download size={18} />
				Download Donote
			</a>
			<a class="btn btn-ghost btn-lg" href="/support/">Get support</a>
		</div>
	</div>
</section>

<style>
	.grid-3 {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.news-grid {
		margin-top: clamp(1rem, 2vw, 1.5rem);
	}

	.game-card {
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.game-card:hover {
		border-color: rgba(255, 255, 255, 0.3);
		transform: translateY(-4px);
	}

	.game-art {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.game-card:hover :global(.art img) {
		transform: scale(1.05);
	}

	.game-status {
		position: absolute;
		top: 0.9rem;
		left: 0.9rem;
	}

	.game-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.65rem;
		padding: clamp(1.2rem, 2.2vw, 1.7rem);
		flex: 1;
	}

	.game-body h3 {
		font-size: clamp(1.9rem, 3vw, 2.5rem);
	}

	.game-body p {
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.65;
	}

	.more {
		margin-top: auto;
		padding-top: 0.5rem;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--accent);
	}

	.game-card:hover .more :global(svg) {
		transform: translateX(3px);
	}

	.more :global(svg) {
		transition: transform 0.2s ease;
	}

	/* Features */
	.feature-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.feature {
		padding: clamp(1.5rem, 3vw, 2.4rem);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--bg-card);
	}

	.feature-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 46px;
		height: 46px;
		border-radius: 10px;
		background: var(--accent-soft);
		color: var(--accent);
		margin-bottom: 1.1rem;
	}

	.feature h3 {
		font-size: clamp(1.7rem, 2.6vw, 2.1rem);
		margin-bottom: 0.7rem;
	}

	.feature p {
		color: var(--muted);
		font-size: 0.98rem;
		line-height: 1.7;
		max-width: 52ch;
	}

	/* Steps */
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
		color: var(--text);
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

	/* Studio */
	.studio-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: center;
	}

	.studio-copy {
		margin-top: 1.2rem;
		color: var(--muted);
		font-size: 1.02rem;
		line-height: 1.75;
		max-width: 560px;
	}

	.studio-grid .btn {
		margin-top: 1.8rem;
	}

	.team-cards {
		display: grid;
		gap: 1rem;
	}

	.team-card {
		padding: clamp(1.5rem, 3vw, 2.2rem);
	}

	.team-card.accent {
		border-color: rgba(255, 91, 31, 0.45);
		background:
			linear-gradient(135deg, rgba(255, 91, 31, 0.12), transparent 60%),
			var(--bg-card);
	}

	.team-role {
		font-weight: 600;
		font-size: 0.76rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.team-card h3 {
		font-size: clamp(1.8rem, 3vw, 2.3rem);
		margin: 0.45rem 0 0.55rem;
	}

	.team-card p {
		color: var(--muted);
		font-size: 0.96rem;
		line-height: 1.65;
	}

	/* CTA band */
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
		font-size: clamp(2.2rem, 4.4vw, 3.6rem);
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	@media (max-width: 960px) {
		.grid-3,
		.steps {
			grid-template-columns: repeat(2, 1fr);
		}

		.studio-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.grid-3,
		.feature-grid,
		.steps {
			grid-template-columns: 1fr;
		}
	}
</style>
