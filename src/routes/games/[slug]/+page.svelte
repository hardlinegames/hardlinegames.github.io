<script>
	import GameArt from '$lib/components/GameArt.svelte';
	import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from '@lucide/svelte';

	let { data } = $props();

	const game = $derived(data.game);
	const external = $derived(game.link?.href?.startsWith('http') ?? false);
	const isDonote = $derived(game.slug === 'donote');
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
		<a class="back" href="/games/"><ArrowLeft size={16} /> All games</a>
		<div class="tags">
			<span class="chip">{game.status}</span>
			<span class="chip chip-ghost">{game.studio}</span>
		</div>
		<h1>{game.title}</h1>
		<p class="tagline">{game.tagline}</p>
		{#if isDonote}
			<div class="hero-actions">
				<a class="btn btn-primary btn-lg" href="/download/">
					<Download size={18} />
					Download Donote
				</a>
				<a class="btn btn-ghost btn-lg" href="#about">About the app <ArrowRight size={17} /></a>
			</div>
		{/if}
	</div>
</section>

<section class="section" id="about">
	<div class="container detail">
		<div class="copy">
			<span class="eyebrow">About {game.title}</span>
			{#each game.description as paragraph}
				<p>{paragraph}</p>
			{/each}

			<div class="actions">
				{#if isDonote}
					<a class="btn btn-primary" href="/download/">
						<Download size={17} />
						Download Donote
					</a>
					<a class="btn btn-ghost" href="/support/">Support</a>
					{#if game.link}
						<a
							class="btn btn-ghost"
							href={game.link.href}
							target="_blank"
							rel="noopener noreferrer"
						>
							Releases on GitHub <ArrowUpRight size={16} />
						</a>
					{/if}
				{:else if game.link}
					<a
						class="btn btn-primary"
						href={game.link.href}
						target={external ? '_blank' : undefined}
						rel={external ? 'noopener noreferrer' : undefined}
					>
						{game.link.label}
						{#if external}<ArrowUpRight size={16} />{/if}
					</a>
				{/if}
			</div>
		</div>

		<aside class="card facts">
			<h2>Details</h2>
			<dl>
				{#each game.facts as fact}
					<div>
						<dt>{fact.label}</dt>
						<dd>{fact.value}</dd>
					</div>
				{/each}
			</dl>
			{#if isDonote}
				<a class="facts-link" href="/download/">Get the latest release <ArrowRight size={16} /></a>
			{/if}
		</aside>
	</div>
</section>

{#if data.others.length}
	<section class="section section-soft">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">More from Hardline</span>
					<h2 class="section-title">Other projects</h2>
				</div>
				<a class="section-link" href="/games/">View all games <ArrowRight size={17} /></a>
			</div>

			<div class="others">
				{#each data.others as other}
					<a class="card other" href={`/games/${other.slug}/`}>
						<div class="other-art">
							<GameArt game={other} />
							<span class="chip other-status">{other.status}</span>
						</div>
						<div class="other-body">
							<h3>{other.title}</h3>
							<p>{other.excerpt}</p>
							<span class="more">View project <ArrowRight size={16} /></span>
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
			linear-gradient(180deg, rgba(11, 11, 14, 0.72) 0%, rgba(11, 11, 14, 0.22) 35%, rgba(11, 11, 14, 0.9) 82%, var(--bg) 100%),
			linear-gradient(90deg, rgba(11, 11, 14, 0.88) 0%, rgba(11, 11, 14, 0.25) 65%, rgba(11, 11, 14, 0) 100%);
	}

	.hero-inner {
		position: relative;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-weight: 500;
		font-size: 0.92rem;
		color: var(--text-2);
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
		font-size: clamp(3rem, 8vw, 7.4rem);
		line-height: 0.88;
		font-weight: 900;
	}

	.tagline {
		margin-top: 1rem;
		font-weight: 500;
		font-size: clamp(1.1rem, 1.8vw, 1.4rem);
		line-height: 1.5;
		color: var(--game-accent);
		max-width: 620px;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.8rem;
	}

	.detail {
		display: grid;
		grid-template-columns: 1.4fr 0.6fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
		scroll-margin-top: var(--nav-h);
	}

	.copy p {
		margin-top: 1.2rem;
		color: var(--text-2);
		font-size: 1.08rem;
		line-height: 1.8;
		max-width: 66ch;
	}

	.copy .eyebrow {
		margin-bottom: 0.4rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
		margin-top: 2.2rem;
	}

	.facts {
		padding: clamp(1.4rem, 3vw, 2rem);
		position: sticky;
		top: calc(var(--nav-h) + 24px);
	}

	.facts h2 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
	}

	.facts dl {
		margin: 0;
	}

	.facts dl div {
		padding: 0.85rem 0;
		border-top: 1px solid var(--line);
	}

	dt {
		font-weight: 600;
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}

	dd {
		margin: 0.25rem 0 0;
		font-size: 0.96rem;
		color: var(--text);
	}

	.facts-link {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--line);
		width: 100%;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--accent);
	}

	.others {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.other {
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.other:hover {
		border-color: rgba(255, 255, 255, 0.3);
		transform: translateY(-4px);
	}

	.other-art {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
	}

	.other-status {
		position: absolute;
		top: 0.9rem;
		left: 0.9rem;
	}

	.other-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.65rem;
		padding: clamp(1.2rem, 2.2vw, 1.8rem);
		flex: 1;
	}

	.other h3 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
	}

	.other p {
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.65;
	}

	.more {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-top: auto;
		padding-top: 0.5rem;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--accent);
	}

	@media (max-width: 860px) {
		.detail {
			grid-template-columns: 1fr;
		}

		.facts {
			position: static;
		}

		.others {
			grid-template-columns: 1fr;
		}
	}
</style>
