<script>
	import { formatDate } from '$lib/news.js';
	import { ArrowRight } from '@lucide/svelte';

	let { post, featured = false } = $props();
</script>

<a class="card news-card" class:featured href={`/news/${post.slug}/`}>
	<div class="media">
		{#if post.image}
			<img src={post.image} alt={post.imageAlt} loading="lazy" />
		{:else}
			<div class="fallback" aria-hidden="true">
				<span>{post.title}</span>
			</div>
		{/if}
		<span class="chip chip-ghost tag">{post.category}</span>
	</div>

	<div class="body">
		<div class="meta">
			<time datetime={post.date}>{formatDate(post.date)}</time>
			<span aria-hidden="true">·</span>
			<span>{post.readingTime} min read</span>
		</div>
		<h3>{post.title}</h3>
		{#if post.excerpt}
			<p>{post.excerpt}</p>
		{/if}
		<span class="more">Read story <ArrowRight size={16} /></span>
	</div>
</a>

<style>
	.news-card {
		display: flex;
		flex-direction: column;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.news-card:hover {
		border-color: rgba(255, 255, 255, 0.3);
		transform: translateY(-4px);
	}

	.media {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		background: #0e0e12;
	}

	.media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	.news-card:hover .media img {
		transform: scale(1.05);
	}

	.tag {
		position: absolute;
		top: 0.9rem;
		left: 0.9rem;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: flex-end;
		padding: 1.4rem;
		background:
			radial-gradient(circle at 80% 15%, rgba(255, 91, 31, 0.32), transparent 45%),
			radial-gradient(circle at 15% 85%, rgba(70, 110, 255, 0.2), transparent 50%),
			linear-gradient(135deg, #17181f, #0c0c10);
	}

	.fallback span {
		font-family: var(--display);
		font-weight: 900;
		font-size: clamp(2rem, 4vw, 3.2rem);
		line-height: 0.9;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.14);
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: clamp(1.2rem, 2.2vw, 1.7rem);
		flex: 1;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.76rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}

	h3 {
		font-size: clamp(1.5rem, 2.3vw, 1.95rem);
		line-height: 1.02;
	}

	.body p {
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.65;
	}

	.more {
		margin-top: auto;
		padding-top: 0.6rem;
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

	.news-card:hover .more :global(svg) {
		transform: translateX(3px);
	}

	/* Featured variant */
	.news-card.featured {
		position: relative;
		border: 0;
		background: #000;
		min-height: clamp(380px, 48vw, 600px);
	}

	.news-card.featured .media {
		position: absolute;
		inset: 0;
		aspect-ratio: auto;
	}

	.news-card.featured .media::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, rgba(11, 11, 14, 0.1) 0%, rgba(11, 11, 14, 0.55) 55%, rgba(11, 11, 14, 0.97) 100%),
			linear-gradient(90deg, rgba(11, 11, 14, 0.7) 0%, transparent 62%);
	}

	.news-card.featured .tag {
		top: clamp(1.2rem, 3vw, 2rem);
		left: clamp(1.2rem, 3vw, 2rem);
		background: var(--accent);
		color: #0b0b0e;
		border: 0;
	}

	.news-card.featured .fallback {
		align-items: center;
		justify-content: center;
	}

	.news-card.featured .fallback span {
		font-size: clamp(3rem, 9vw, 7rem);
		color: rgba(255, 255, 255, 0.1);
	}

	.news-card.featured .body {
		position: relative;
		z-index: 1;
		justify-content: flex-end;
		width: min(760px, 100%);
		padding: clamp(1.4rem, 4vw, 3rem);
		gap: 0.85rem;
	}

	.news-card.featured h3 {
		font-size: clamp(2.4rem, 5.6vw, 4.8rem);
		line-height: 0.92;
	}

	.news-card.featured .body p {
		font-size: clamp(0.95rem, 1.3vw, 1.1rem);
		color: var(--text-2);
		max-width: 560px;
	}

	.news-card.featured .more {
		margin-top: 0;
		padding-top: 0.4rem;
	}
</style>
