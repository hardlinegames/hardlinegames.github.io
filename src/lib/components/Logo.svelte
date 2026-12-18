<script>
	let { compact = false } = $props();
</script>

<span class="logo" class:compact>
	<svg class="mark" viewBox="0 0 36 36" aria-hidden="true">
		<path d="M2 2h10v12h12V2h10v32H24V24H12v10H2z" fill="currentColor" />
	</svg>
	<span class="word">
		<strong>Hardline</strong>
		{#if !compact}<em>Games</em>{/if}
	</span>
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		line-height: 1;
	}

	.mark {
		width: 30px;
		height: 30px;
		color: var(--accent);
		flex: none;
	}

	.word {
		display: flex;
		flex-direction: column;
		gap: 0.18rem;
	}

	strong {
		font-family: var(--display);
		font-weight: 900;
		font-size: 1.5rem;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--text);
	}

	em {
		font-style: normal;
		font-family: var(--display);
		font-weight: 600;
		font-size: 0.62rem;
		letter-spacing: 0.42em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.compact .mark {
		width: 26px;
		height: 26px;
	}
</style>
