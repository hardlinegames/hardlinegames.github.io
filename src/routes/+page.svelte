<script>
	import NewsCard from '$lib/components/NewsCard.svelte';
	import GameArt from '$lib/components/GameArt.svelte';

	let { data } = $props();

	const featured = $derived(data.posts[0]);
	const rest = $derived(data.posts.slice(1, 4));
	const donote = $derived(data.games.find((game) => game.slug === 'donote'));
	const others = $derived(data.games.filter((game) => game.slug !== 'donote'));

	const tickerItems = [
		'Donote v6 — out now',
		'Cosmic Outlaws — in development',
		'Outlaws: Seized — live',
		'Hardline Central — developer'
	];
</script>

<svelte:head>
	<title>Hardline Games — Game Development Publisher</title>
	<meta
		name="description"
		content="Hardline Games is a game development publisher. We publish games and build them with our own teams, like Hardline Central."
	/>
</svelte:head>

<section class="hero">
	<div class="hero-bg" aria-hidden="true"></div>
	<div class="hero-shade" aria-hidden="true"></div>

	<div class="container hero-inner">
		<span class="eyebrow">Game development publisher</span>
		<h1>We publish<br /><span>worlds.</span></h1>
		<p class="lede">
			Hardline Games publishes games. Hardline Central, our development team, builds them. From
			tools for game developers to new universes.
		</p>
		<div class="hero-cta">
			<a class="btn btn-primary" href="/news/">Latest news</a>
			<a class="btn btn-ghost" href="/games/">Our games</a>
		</div>
	</div>
</section>

<div class="ticker" aria-hidden="true">
	<div class="ticker-track">
		{#each [0, 1] as _}
			<div class="ticker-group">
				{#each tickerItems as item}
					<span>{item}</span>
					<i></i>
				{/each}
			</div>
		{/each}
	</div>
</div>

{#if featured}
	<section class="section news">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Newsroom</span>
					<h2 class="section-title">Latest news</h2>
				</div>
				<a class="section-link" href="/news/">All news <span aria-hidden="true">→</span></a>
			</div>

			<NewsCard post={featured} featured />

			{#if rest.length}
				<div class="news-grid">
					{#each rest as post}
						<NewsCard {post} />
					{/each}
				</div>
			{/if}
		</div>
	</section>
{/if}

<section class="section games">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">Our products</span>
				<h2 class="section-title">Games &amp; tools</h2>
			</div>
			<a class="section-link" href="/games/">All games <span aria-hidden="true">→</span></a>
		</div>

		{#if donote}
			<a class="game-hero" href={`/games/${donote.slug}/`}>
				<div class="game-hero-art">
					<GameArt game={donote} />
				</div>
				<div class="game-hero-body">
					<div class="game-tags">
						<span class="chip">{donote.status}</span>
						<span class="chip chip-ghost">{donote.studio}</span>
					</div>
					<h3>{donote.title}</h3>
					<p class="tagline">{donote.tagline}</p>
					<p class="desc">{donote.excerpt}</p>
					<span class="section-link">Explore {donote.title} <span aria-hidden="true">→</span></span>
				</div>
			</a>
		{/if}

		<div class="games-grid">
			{#each others as game}
				<a class="game-card" href={`/games/${game.slug}/`}>
					<div class="game-card-art">
						<GameArt {game} />
					</div>
					<div class="game-card-body">
						<div class="game-tags">
							<span class="chip">{game.status}</span>
						</div>
						<h3>{game.title}</h3>
						<p>{game.excerpt}</p>
						<span class="section-link">View project <span aria-hidden="true">→</span></span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="section studio">
	<div class="container studio-grid">
		<div>
			<span class="eyebrow">The studio</span>
			<h2 class="section-title">One publisher.<br />Our own teams.</h2>
			<p class="studio-copy">
				Hardline Games is a game development publisher. We publish games, and we also develop
				them ourselves through our own teams — a model close to Rockstar Games.
			</p>
			<p class="studio-copy">
				Hardline Central (formerly intensedgames) is our development team. It builds the games
				that Hardline Games publishes.
			</p>
			<a class="btn btn-ghost" href="/studio/">About the studio</a>
		</div>

		<div class="team-cards">
			<div class="team-card">
				<span class="team-role">Publisher</span>
				<h3>Hardline Games</h3>
				<p>Releases, campaigns, the website and the public voice of our games.</p>
			</div>
			<div class="team-card accent">
				<span class="team-role">Developer</span>
				<h3>Hardline Central</h3>
				<p>Formerly intensedgames. Builds the games and tools we publish, like Donote.</p>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: min(94vh, 900px);
		display: flex;
		align-items: flex-end;
		padding: calc(var(--nav-h) + 4rem) 0 clamp(3.5rem, 8vh, 6rem);
		overflow: hidden;
		isolation: isolate;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		z-index: -2;
		background: url('/images/hero.webp') center 35% / cover no-repeat;
		transform: scale(1.02);
	}

	.hero-shade {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			linear-gradient(180deg, rgba(8, 9, 11, 0.72) 0%, rgba(8, 9, 11, 0.18) 32%, rgba(8, 9, 11, 0.72) 72%, var(--bg) 100%),
			linear-gradient(90deg, rgba(8, 9, 11, 0.82) 0%, rgba(8, 9, 11, 0.25) 55%, rgba(8, 9, 11, 0) 100%);
	}

	.hero-inner {
		position: relative;
	}

	h1 {
		margin: 1.1rem 0 1.4rem;
		font-size: clamp(3.6rem, 11vw, 9.5rem);
		font-weight: 900;
		line-height: 0.84;
		letter-spacing: -0.005em;
	}

	h1 span {
		color: var(--accent);
	}

	.lede {
		max-width: 560px;
		font-size: clamp(1rem, 1.4vw, 1.18rem);
		line-height: 1.65;
		color: #d6d3cc;
	}

	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.9rem;
		margin-top: 2.2rem;
	}

	/* Ticker */
	.ticker {
		border-top: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
		background: #0a0b0e;
		overflow: hidden;
		padding: 0.95rem 0;
	}

	.ticker-track {
		display: flex;
		width: max-content;
		animation: ticker 32s linear infinite;
	}

	.ticker-group {
		display: flex;
		align-items: center;
		flex: none;
	}

	.ticker span {
		font-family: var(--display);
		font-weight: 700;
		font-size: 1.15rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--text);
		padding: 0 1.6rem;
		white-space: nowrap;
	}

	.ticker i {
		width: 7px;
		height: 7px;
		background: var(--accent);
		transform: rotate(45deg);
		flex: none;
	}

	@keyframes ticker {
		to {
			transform: translateX(-50%);
		}
	}

	/* News */
	.news-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
		margin-top: clamp(1rem, 2vw, 1.6rem);
	}

	/* Games */
	.game-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.game-hero {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		background: var(--bg-card);
		border: 1px solid var(--line);
		overflow: hidden;
		transition: border-color 0.25s ease;
	}

	.game-hero:hover {
		border-color: var(--line-strong);
	}

	.game-hero-art {
		min-height: 380px;
		overflow: hidden;
	}

	.game-hero:hover :global(.art img) {
		transform: scale(1.04);
	}

	.game-hero-body {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: 0.8rem;
		padding: clamp(1.6rem, 4vw, 3.4rem);
	}

	.game-hero h3 {
		font-size: clamp(2.6rem, 5vw, 4.6rem);
		line-height: 0.88;
	}

	.tagline {
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(1.2rem, 2vw, 1.6rem);
		letter-spacing: 0.03em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.desc {
		color: var(--muted);
		font-size: 0.98rem;
		line-height: 1.7;
		margin-bottom: 0.6rem;
	}

	.games-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
		margin-top: clamp(1rem, 2vw, 1.6rem);
	}

	.game-card {
		display: flex;
		flex-direction: column;
		background: var(--bg-card);
		border: 1px solid var(--line);
		overflow: hidden;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.game-card:hover {
		border-color: var(--line-strong);
		transform: translateY(-4px);
	}

	.game-card-art {
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.game-card:hover :global(.art img) {
		transform: scale(1.04);
	}

	.game-card-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.7rem;
		padding: clamp(1.3rem, 2.5vw, 2rem);
		flex: 1;
	}

	.game-card h3 {
		font-size: clamp(1.9rem, 3vw, 2.6rem);
	}

	.game-card p {
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.65;
	}

	.game-card .section-link {
		margin-top: auto;
		padding-top: 0.5rem;
		border-bottom: 0;
		color: var(--accent);
	}

	/* Studio */
	.studio-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: center;
	}

	.studio-copy {
		margin-top: 1.4rem;
		color: var(--muted);
		font-size: 1.02rem;
		line-height: 1.75;
		max-width: 560px;
	}

	.studio-copy + .studio-copy {
		margin-top: 1rem;
	}

	.studio .btn {
		margin-top: 2rem;
	}

	.team-cards {
		display: grid;
		gap: 1rem;
	}

	.team-card {
		padding: clamp(1.5rem, 3vw, 2.2rem);
		border: 1px solid var(--line);
		background: var(--bg-card);
	}

	.team-card.accent {
		border-color: rgba(255, 91, 31, 0.45);
		background:
			linear-gradient(135deg, rgba(255, 91, 31, 0.12), transparent 60%),
			var(--bg-card);
	}

	.team-role {
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.85rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.team-card h3 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		margin: 0.5rem 0 0.6rem;
	}

	.team-card p {
		color: var(--muted);
		font-size: 0.95rem;
	}

	@media (max-width: 960px) {
		.news-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.game-hero {
			grid-template-columns: 1fr;
		}

		.game-hero-art {
			min-height: 0;
			aspect-ratio: 16 / 9;
		}

		.studio-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.news-grid,
		.games-grid {
			grid-template-columns: 1fr;
		}

		.hero {
			min-height: 88vh;
		}
	}
</style>
