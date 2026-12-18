<script>
	import GameArt from '$lib/components/GameArt.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import { ArrowRight, ArrowUpRight, Download } from '@lucide/svelte';

	let { data } = $props();

	let filter = $state('all');

	const filters = $derived([
		{ id: 'all', label: 'All', count: data.games.length },
		...Array.from(new Set(data.games.map((game) => game.status))).map((status) => ({
			id: status,
			label: status,
			count: data.games.filter((game) => game.status === status).length
		}))
	]);

	const visible = $derived(
		filter === 'all' ? data.games : data.games.filter((game) => game.status === filter)
	);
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
		<p>Everything we publish. Some of it is built by Hardline Central, our own development team.</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="bar">
			<FilterBar options={filters} bind:value={filter} label="Filter games by status" />
			<a class="section-link" href="/download/"><Download size={16} /> Download Donote</a>
		</div>

		<div class="grid">
			{#each visible as game}
				<a class="card game-card" href={`/games/${game.slug}/`}>
					<div class="game-art">
						<GameArt {game} />
						<span class="chip game-status">{game.status}</span>
					</div>
					<div class="game-body">
						<span class="studio">{game.studio}</span>
						<h2>{game.title}</h2>
						<p class="tagline">{game.tagline}</p>
						<p class="desc">{game.excerpt}</p>
						<div class="game-foot">
							<span class="more">View project <ArrowRight size={16} /></span>
							{#if game.slug === 'donote'}
								<span class="foot-cta" role="presentation">
									<Download size={15} /> Download
								</span>
							{:else if game.link?.href?.startsWith('/outlaws/')}
								<span class="foot-cta" role="presentation">
									Open page <ArrowUpRight size={15} />
								</span>
							{/if}
						</div>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 2rem;
		flex-wrap: wrap;
		margin-bottom: clamp(1.4rem, 3vw, 2.2rem);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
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
		gap: 0.55rem;
		padding: clamp(1.2rem, 2.2vw, 1.8rem);
		flex: 1;
	}

	.studio {
		font-weight: 600;
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
	}

	h2 {
		font-size: clamp(2rem, 3.2vw, 2.7rem);
		line-height: 0.95;
	}

	.tagline {
		font-weight: 500;
		font-size: 0.95rem;
		color: var(--text-2);
	}

	.desc {
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.65;
	}

	.game-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
		width: 100%;
		margin-top: auto;
		padding-top: 1rem;
		border-top: 1px solid var(--line);
	}

	.more {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--accent);
	}

	.more :global(svg) {
		transition: transform 0.2s ease;
	}

	.game-card:hover .more :global(svg) {
		transform: translateX(3px);
	}

	.foot-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 500;
		font-size: 0.86rem;
		color: var(--muted);
	}

	@media (max-width: 960px) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 640px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
