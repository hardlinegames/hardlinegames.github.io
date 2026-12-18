<script>
	import { formatDate } from '$lib/news.js';

	let { post, featured = false } = $props();
</script>

<a class="card" class:featured href={`/news/${post.slug}/`}>
	<div class="media">
		{#if post.image}
			<img src={post.image} alt={post.imageAlt} loading="lazy" />
		{:else}
			<div class="fallback" aria-hidden="true">
				<span>{post.title}</span>
			</div>
		{/if}
		<span class="chip chip-ghost">{post.category}</span>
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
		<span class="more">Read story <span aria-hidden="true">→</span></span>
	</div>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		background: var(--bg-card);
		border: 1px solid var(--line);
		overflow: hidden;
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.card:hover {
		border-color: var(--line-strong);
		transform: translateY(-4px);
	}

	.media {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		background: #0b0d10;
	}

	.media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	.card:hover .media img {
		transform: scale(1.05);
	}

	.media .chip {
		position: absolute;
		top: 1rem;
		left: 1rem;
	}

	.fallback {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: flex-end;
		padding: 1.4rem;
		background:
			radial-gradient(circle at 80% 15%, rgba(255, 91, 31, 0.35), transparent 45%),
			radial-gradient(circle at 15% 85%, rgba(70, 110, 255, 0.22), transparent 50%),
			linear-gradient(135deg, #14171d, #0a0b0e);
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
		gap: 0.7rem;
		padding: clamp(1.2rem, 2.2vw, 1.8rem);
		flex: 1;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}

	h3 {
		font-size: clamp(1.5rem, 2.4vw, 2rem);
		line-height: 1;
	}

	.body p {
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.6;
	}

	.more {
		margin-top: auto;
		padding-top: 0.6rem;
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.95rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--accent);
	}

	/* Featured variant */
	.card.featured {
		position: relative;
		border: 0;
		background: #000;
		min-height: clamp(380px, 52vw, 620px);
	}

	.card.featured .media {
		position: absolute;
		inset: 0;
		aspect-ratio: auto;
	}

	.card.featured .media::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, rgba(8, 9, 11, 0.15) 0%, rgba(8, 9, 11, 0.55) 55%, rgba(8, 9, 11, 0.96) 100%),
			linear-gradient(90deg, rgba(8, 9, 11, 0.7) 0%, transparent 60%);
	}

	.card.featured .media .chip {
		top: clamp(1.2rem, 3vw, 2.2rem);
		left: clamp(1.2rem, 3vw, 2.2rem);
		background: var(--accent);
		color: #0b0b0b;
		border: 0;
	}

	.card.featured .fallback {
		align-items: center;
		justify-content: center;
	}

	.card.featured .fallback span {
		font-size: clamp(3rem, 9vw, 7rem);
		color: rgba(255, 255, 255, 0.1);
	}

	.card.featured .body {
		position: relative;
		z-index: 1;
		justify-content: flex-end;
		width: min(760px, 100%);
		padding: clamp(1.4rem, 4vw, 3rem);
		gap: 0.9rem;
	}

	.card.featured h3 {
		font-size: clamp(2.4rem, 6vw, 5rem);
		line-height: 0.9;
	}

	.card.featured .body p {
		font-size: clamp(0.95rem, 1.3vw, 1.1rem);
		color: #d6d3cc;
		max-width: 560px;
	}

	.card.featured .more {
		margin-top: 0;
		padding-top: 0.4rem;
	}
</style>
