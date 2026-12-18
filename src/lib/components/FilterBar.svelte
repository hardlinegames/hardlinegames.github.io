<script>
	let { options, value = $bindable('all'), label = 'Filter' } = $props();
</script>

<div class="filters" role="group" aria-label={label}>
	{#each options as option}
		{@const count = option.count ?? 0}
		<button
			type="button"
			class:active={value === option.id}
			aria-pressed={value === option.id}
			onclick={() => (value = option.id)}
		>
			{option.label}
			{#if option.count !== undefined}
				<span class="count">{count}</span>
			{/if}
		</button>
	{/each}
</div>

<style>
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	button {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 0.95rem;
		font-family: var(--body);
		font-weight: 500;
		font-size: 0.92rem;
		color: var(--text-2);
		background: transparent;
		border: 1px solid var(--line);
		border-radius: 999px;
		cursor: pointer;
		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease;
	}

	button:hover {
		border-color: var(--line-strong);
		color: var(--text);
	}

	button.active {
		background: #ffffff;
		border-color: #ffffff;
		color: #0b0b0e;
		font-weight: 600;
	}

	.count {
		font-size: 0.78rem;
		opacity: 0.7;
	}
</style>
