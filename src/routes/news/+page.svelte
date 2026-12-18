<script>
	import NewsCard from '$lib/components/NewsCard.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';

	let { data } = $props();

	let category = $state('all');

	const categories = $derived([
		{ id: 'all', label: 'All', count: data.posts.length },
		...Array.from(new Set(data.posts.map((post) => post.category))).map((cat) => ({
			id: cat,
			label: cat,
			count: data.posts.filter((post) => post.category === cat).length
		}))
	]);

	const visible = $derived(
		category === 'all' ? data.posts : data.posts.filter((post) => post.category === category)
	);

	const featured = $derived(category === 'all' ? visible[0] : null);
	const rest = $derived(featured ? visible.slice(1) : visible);
</script>

<svelte:head>
	<title>News — Hardline Games</title>
	<meta name="description" content="News from Hardline Games: releases, announcements and campaigns." />
</svelte:head>

<section class="page-head">
	<div class="container">
		<span class="eyebrow">Newsroom</span>
		<h1>News</h1>
		<p>Releases, announcements and campaigns from Hardline Games and Hardline Central.</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="bar">
			<FilterBar options={categories} bind:value={category} label="Filter news by category" />
		</div>

		{#if featured}
			<NewsCard post={featured} featured />
		{/if}

		{#if rest.length}
			<div class="grid">
				{#each rest as post}
					<NewsCard {post} />
				{/each}
			</div>
		{/if}

		{#if !visible.length}
			<p class="empty">No posts in this category yet.</p>
		{/if}
	</div>
</section>

<style>
	.bar {
		margin-bottom: clamp(1.2rem, 2.4vw, 1.8rem);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
		margin-top: clamp(1rem, 2vw, 1.5rem);
	}

	.empty {
		color: var(--muted);
		padding: 2rem 0;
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
