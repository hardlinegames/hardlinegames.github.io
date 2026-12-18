<script>
	import GameArt from '$lib/components/GameArt.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Games &amp; Tools — Hardline Games</title>
	<meta
		name="description"
		content="Games, tools and campaigns published by Hardline Games and developed by Hardline Central."
	/>
</svelte:head>

<section class="page-head">
	<div class="container">
		<span class="eyebrow">Our products</span>
		<h1>Games &amp; tools</h1>
		<p>
			Everything we publish. Some of it is built by Hardline Central, our own development team.
		</p>
	</div>
</section>

<section class="section">
	<div class="container list">
		{#each data.games as game, i}
			<article class="game" class:reverse={i % 2 === 1}>
				<a class="art-link" href={`/games/${game.slug}/`} aria-label={`View ${game.title}`}>
					<div class="art">
						<GameArt {game} />
					</div>
				</a>

				<div class="info">
					<div class="tags">
						<span class="chip">{game.status}</span>
						<span class="chip chip-ghost">{game.studio}</span>
					</div>
					<h2><a href={`/games/${game.slug}/`}>{game.title}</a></h2>
					<p class="tagline">{game.tagline}</p>
					<p class="desc">{game.excerpt}</p>

					<dl class="facts">
						{#each game.facts as fact}
							<div>
								<dt>{fact.label}</dt>
								<dd>{fact.value}</dd>
							</div>
						{/each}
					</dl>

					<div class="actions">
						<a class="btn btn-primary" href={`/games/${game.slug}/`}>Details</a>
						{#if game.link}
							<a
								class="btn btn-ghost"
								href={game.link.href}
								target={game.link.href.startsWith('http') ? '_blank' : undefined}
								rel={game.link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
							>
								{game.link.label}
							</a>
						{/if}
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.page-head {
		padding: calc(var(--nav-h) + clamp(3.5rem, 8vw, 6rem)) 0 clamp(2rem, 4vw, 3rem);
		border-bottom: 1px solid var(--line);
		background:
			radial-gradient(circle at 85% 0%, rgba(255, 91, 31, 0.16), transparent 45%),
			var(--bg);
	}

	h1 {
		font-size: clamp(3.2rem, 8.5vw, 7rem);
		line-height: 0.86;
		margin: 0.8rem 0 1rem;
	}

	.page-head p {
		color: var(--muted);
		max-width: 560px;
		font-size: 1.05rem;
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: clamp(3rem, 7vw, 6rem);
	}

	.game {
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: center;
	}

	.game.reverse .art-link {
		order: 2;
	}

	.art {
		aspect-ratio: 16 / 10;
		border: 1px solid var(--line);
		overflow: hidden;
	}

	.art-link:hover :global(.art img) {
		transform: scale(1.04);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	h2 {
		font-size: clamp(2.6rem, 5vw, 4.4rem);
		line-height: 0.88;
	}

	h2 a {
		transition: color 0.2s ease;
	}

	h2 a:hover {
		color: var(--accent);
	}

	.tagline {
		margin-top: 0.8rem;
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(1.15rem, 2vw, 1.5rem);
		letter-spacing: 0.03em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.desc {
		margin-top: 1rem;
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.75;
		max-width: 540px;
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem 1.5rem;
		margin: 1.8rem 0 0;
		padding: 1.4rem 0 0;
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
		font-size: 0.95rem;
		color: var(--text);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 2rem;
	}

	@media (max-width: 860px) {
		.game {
			grid-template-columns: 1fr;
		}

		.game.reverse .art-link {
			order: 0;
		}
	}
</style>
