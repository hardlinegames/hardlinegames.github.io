<script>
	let { game } = $props();

	const contain = $derived(game.slug === 'outlaws-seized');
</script>

<div class="art" class:contain class:typographic={!game.image} style={`--game-accent: ${game.accent ?? '#ff5b1f'}`}>
	{#if game.image}
		<img src={game.image} alt={game.imageAlt} loading="lazy" />
	{:else}
		<div class="stars" aria-hidden="true"></div>
		<div class="type" aria-hidden="true">
			<span class="small">{game.studio}</span>
			<span class="big">{game.title}</span>
		</div>
	{/if}
</div>

<style>
	.art {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: #0b0d10;
	}

	.art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	.art.contain {
		background:
			radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.18), transparent 60%),
			#05070c;
	}

	.art.contain img {
		object-fit: contain;
		padding: clamp(1rem, 4%, 2.5rem);
	}

	.art.typographic {
		background:
			radial-gradient(circle at 78% 18%, color-mix(in srgb, var(--game-accent) 45%, transparent), transparent 48%),
			radial-gradient(circle at 12% 88%, rgba(60, 90, 200, 0.3), transparent 52%),
			linear-gradient(140deg, #151922 0%, #08090c 70%);
	}

	.stars {
		position: absolute;
		inset: 0;
		background-image:
			radial-gradient(1px 1px at 12% 22%, rgba(255, 255, 255, 0.8), transparent),
			radial-gradient(1px 1px at 28% 68%, rgba(255, 255, 255, 0.6), transparent),
			radial-gradient(1.5px 1.5px at 44% 14%, rgba(255, 255, 255, 0.7), transparent),
			radial-gradient(1px 1px at 62% 42%, rgba(255, 255, 255, 0.55), transparent),
			radial-gradient(1.5px 1.5px at 76% 76%, rgba(255, 255, 255, 0.7), transparent),
			radial-gradient(1px 1px at 88% 30%, rgba(255, 255, 255, 0.6), transparent),
			radial-gradient(1px 1px at 54% 88%, rgba(255, 255, 255, 0.5), transparent),
			radial-gradient(1px 1px at 8% 52%, rgba(255, 255, 255, 0.5), transparent);
	}

	.type {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding: clamp(1.4rem, 4vw, 3rem);
	}

	.small {
		font-family: var(--display);
		font-weight: 700;
		font-size: clamp(0.85rem, 1.2vw, 1.05rem);
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--game-accent);
		margin-bottom: 0.5rem;
	}

	.big {
		font-family: var(--display);
		font-weight: 900;
		font-size: clamp(2.8rem, 6vw, 5.4rem);
		line-height: 0.86;
		text-transform: uppercase;
		color: var(--text);
	}
</style>
