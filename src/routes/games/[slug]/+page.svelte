<script>
	import GameArt from '$lib/components/GameArt.svelte';

	let { data } = $props();

	const game = $derived(data.game);
	const external = $derived(game.link?.href?.startsWith('http') ?? false);
</script>

<svelte:head>
	<title>{game.title} — Hardline Games</title>
	<meta name="description" content={game.excerpt} />
</svelte:head>

<section class="hero" style={`--game-accent: ${game.accent ?? '#ff5b1f'}`}>
	<div class="hero-art">
		<GameArt {game} />
	</div>
	<div class="hero-shade" aria-hidden="true"></div>

	<div class="container hero-inner">
		<a class="back" href="/games/"><span aria-hidden="true">←</span> All games</a>
		<div class="tags">
			<span class="chip">{game.status}</span>
			<span class="chip chip-ghost">{game.studio}</span>
		</div>
		<h1>{game.title}</h1>
		<p class="tagline">{game.tagline}</p>
	</div>
</section>

<section class="section">
	<div class="container detail">
		<div class="copy">
			<span class="eyebrow">About {game.title}</span>
			{#each game.description as paragraph}
				<p>{paragraph}</p>
			{/each}

			{#if game.link}
				<div class="actions">
					<a
						class="btn btn-primary"
						href={game.link.href}
						target={external ? '_blank' : undefined}
						rel={external ? 'noopener noreferrer' : undefined}
					>
						{game.link.label}
						{#if external}<span aria-hidden="true">↗</span>{/if}
					</a>
				</div>
			{/if}
		</div>

		<aside class="facts">
			<h2>Details</h2>
			<dl>
				{#each game.facts as fact}
					<div>
						<dt>{fact.label}</dt>
						<dd>{fact.value}</dd>
					</div>
				{/each}
			</dl>
		</aside>
	</div>
</section>

{#if data.others.length}
	<section class="section more">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">More from Hardline</span>
					<h2 class="section-title">Other projects</h2>
				</div>
				<a class="section-link" href="/games/">All games <span aria-hidden="true">→</span></a>
			</div>

			<div class="others">
				{#each data.others as other}
					<a class="other" href={`/games/${other.slug}/`}>
						<div class="other-art">
							<GameArt game={other} />
						</div>
						<div class="other-body">
							<span class="chip">{other.status}</span>
							<h3>{other.title}</h3>
							<p>{other.excerpt}</p>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</section>
{/if}

<style>
	.hero {
		position: relative;
		min-height: min(78vh, 760px);
		display: flex;
		align-items: flex-end;
		padding: calc(var(--nav-h) + 4rem) 0 clamp(2.5rem, 6vw, 4.5rem);
		overflow: hidden;
		isolation: isolate;
		border-bottom: 1px solid var(--line);
	}

	.hero-art {
		position: absolute;
		inset: 0;
		z-index: -2;
	}

	.hero-art :global(.art img) {
		object-fit: cover;
	}

	.hero-art :global(.art.contain) {
		background: #05070c;
	}

	.hero-art :global(.art.contain img) {
		object-fit: contain;
		padding: 2rem;
		opacity: 0.7;
	}

	.hero-shade {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			linear-gradient(180deg, rgba(8, 9, 11, 0.7) 0%, rgba(8, 9, 11, 0.25) 35%, rgba(8, 9, 11, 0.9) 82%, var(--bg) 100%),
			linear-gradient(90deg, rgba(8, 9, 11, 0.85) 0%, rgba(8, 9, 11, 0.2) 65%, rgba(8, 9, 11, 0) 100%);
	}

	.hero-inner {
		position: relative;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.95rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--muted);
		margin-bottom: 1.8rem;
		transition: color 0.2s ease;
	}

	.back:hover {
		color: var(--accent);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	h1 {
		font-size: clamp(3.2rem, 9vw, 8rem);
		line-height: 0.84;
		font-weight: 900;
	}

	.tagline {
		margin-top: 1rem;
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(1.25rem, 2.4vw, 1.9rem);
		letter-spacing: 0.03em;
		text-transform: uppercase;
		color: var(--game-accent);
	}

	.detail {
		display: grid;
		grid-template-columns: 1.4fr 0.6fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
	}

	.copy p {
		margin-top: 1.3rem;
		color: #d6d3cc;
		font-size: 1.06rem;
		line-height: 1.8;
		max-width: 680px;
	}

	.copy .eyebrow {
		margin-bottom: 0.4rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 2.2rem;
	}

	.facts {
		padding: clamp(1.4rem, 3vw, 2rem);
		border: 1px solid var(--line);
		background: var(--bg-card);
	}

	.facts h2 {
		font-size: 1.5rem;
		margin-bottom: 1.2rem;
	}

	.facts dl {
		margin: 0;
	}

	.facts dl div {
		padding: 0.9rem 0;
		border-top: 1px solid var(--line);
	}

	dt {
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.8rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--muted);
	}

	dd {
		margin: 0.25rem 0 0;
		font-size: 0.98rem;
		color: var(--text);
	}

	.others {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
	}

	.other {
		display: flex;
		flex-direction: column;
		background: var(--bg-card);
		border: 1px solid var(--line);
		overflow: hidden;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.other:hover {
		border-color: var(--line-strong);
		transform: translateY(-4px);
	}

	.other-art {
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.other-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.7rem;
		padding: clamp(1.3rem, 2.5vw, 2rem);
	}

	.other h3 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
	}

	.other p {
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.65;
	}

	@media (max-width: 860px) {
		.detail {
			grid-template-columns: 1fr;
		}

		.others {
			grid-template-columns: 1fr;
		}
	}
</style>
