<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Page not found — Hardline Games</title>
</svelte:head>

<section class="error">
	<div class="container">
		<span class="eyebrow">Error {page.status}</span>
		<h1>Lost in the void.</h1>
		<p>This page does not exist, or it moved.</p>
		<a class="btn btn-primary" href="/">Back to home</a>
	</div>
</section>

<style>
	.error {
		min-height: 80vh;
		display: flex;
		align-items: center;
		padding: calc(var(--nav-h) + 3rem) 0 4rem;
	}

	h1 {
		font-size: clamp(3rem, 9vw, 7rem);
		margin: 1rem 0;
	}

	p {
		color: var(--muted);
		margin-bottom: 2rem;
		font-size: 1.1rem;
	}
</style>
