<script>
	import NewsCard from '$lib/components/NewsCard.svelte';

	let { data } = $props();

	const featured = $derived(data.posts[0]);
	const rest = $derived(data.posts.slice(1));
</script>

<svelte:head>
	<title>News — Hardline Games</title>
	<meta
		name="description"
		content="News from Hardline Games: releases, announcements and campaigns."
	/>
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
		font-size: clamp(3.4rem, 9vw, 7.5rem);
		line-height: 0.86;
		margin: 0.8rem 0 1rem;
	}

	.page-head p {
		color: var(--muted);
		max-width: 560px;
		font-size: 1.05rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
		margin-top: clamp(1rem, 2vw, 1.6rem);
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
