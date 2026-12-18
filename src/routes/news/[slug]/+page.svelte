<script>
	import NewsCard from '$lib/components/NewsCard.svelte';
	import { formatDate } from '$lib/news.js';

	let { data } = $props();

	const post = $derived(data.post);
</script>

<svelte:head>
	<title>{post.title} — Hardline Games</title>
	<meta name="description" content={post.excerpt} />
</svelte:head>

<article>
	<header class="article-head">
		<div class="container">
			<a class="back" href="/news/"><span aria-hidden="true">←</span> All news</a>
			<div class="meta">
				<span class="chip">{post.category}</span>
				<time datetime={post.date}>{formatDate(post.date)}</time>
				<span aria-hidden="true">·</span>
				<span>{post.readingTime} min read</span>
			</div>
			<h1>{post.title}</h1>
			{#if post.excerpt}
				<p class="excerpt">{post.excerpt}</p>
			{/if}
		</div>
	</header>

	{#if post.image}
		<div class="hero-image">
			<div class="container">
				<img src={post.image} alt={post.imageAlt} />
			</div>
		</div>
	{/if}

	<div class="container article-body">
		<div class="prose">
			{@html post.html}
		</div>
		<p class="byline">Published by {post.author}</p>
	</div>
</article>

{#if data.more.length}
	<section class="section more">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Keep reading</span>
					<h2 class="section-title">More news</h2>
				</div>
				<a class="section-link" href="/news/">All news <span aria-hidden="true">→</span></a>
			</div>
			<div class="grid">
				{#each data.more as item}
					<NewsCard post={item} />
				{/each}
			</div>
		</div>
	</section>
{/if}

<style>
	.article-head {
		padding: calc(var(--nav-h) + clamp(3rem, 7vw, 5.5rem)) 0 clamp(2rem, 4vw, 3rem);
		background:
			radial-gradient(circle at 88% 0%, rgba(255, 91, 31, 0.14), transparent 45%),
			var(--bg);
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
		margin-bottom: 2rem;
		transition: color 0.2s ease;
	}

	.back:hover {
		color: var(--accent);
	}

	.meta {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.6rem;
		font-size: 0.82rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}

	h1 {
		font-size: clamp(2.6rem, 7vw, 6rem);
		line-height: 0.88;
		margin: 1.2rem 0 1.2rem;
		max-width: 1000px;
	}

	.excerpt {
		max-width: 680px;
		font-size: clamp(1.05rem, 1.5vw, 1.25rem);
		line-height: 1.6;
		color: #d6d3cc;
	}

	.hero-image {
		padding-bottom: clamp(1rem, 3vw, 2rem);
	}

	.hero-image img {
		width: 100%;
		max-height: 620px;
		object-fit: cover;
		border: 1px solid var(--line);
	}

	.article-body {
		padding-top: clamp(1.5rem, 4vw, 3rem);
		padding-bottom: clamp(3rem, 6vw, 5rem);
	}

	.prose {
		max-width: 760px;
	}

	.byline {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		max-width: 760px;
		font-family: var(--display);
		font-weight: 600;
		font-size: 0.95rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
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
