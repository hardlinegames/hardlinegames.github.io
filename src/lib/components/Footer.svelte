<script>
	import Logo from './Logo.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="container">
		<div class="top">
			<div class="brand-col">
				<a href="/" aria-label="Hardline Games home"><Logo /></a>
				<p>
					Game development publisher. We publish games, and we build them with our own teams.
				</p>
			</div>

			<div class="cols">
				<div>
					<h3>Explore</h3>
					<a href="/news/">News</a>
					<a href="/games/">Games</a>
					<a href="/studio/">Studio</a>
				</div>
				<div>
					<h3>Projects</h3>
					<a href="/games/donote/">Donote</a>
					<a href="/games/cosmic-outlaws/">Cosmic Outlaws</a>
					<a href="/games/outlaws-seized/">Outlaws: Seized</a>
				</div>
				<div>
					<h3>Connect</h3>
					<a href="https://github.com/hardlinegames" target="_blank" rel="noopener noreferrer">
						GitHub <span aria-hidden="true">↗</span>
					</a>
					<a
						href="https://github.com/hardlinegames/donote/releases"
						target="_blank"
						rel="noopener noreferrer"
					>
						Donote releases <span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</div>

		<div class="wordmark" aria-hidden="true">Hardline Games</div>

		<div class="bottom">
			<p>© {year} Hardline Games. All rights reserved.</p>
			<p>Published by Hardline Games · Built by Hardline Central</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--line);
		background: #060708;
		padding: clamp(48px, 6vw, 80px) 0 2rem;
		overflow: hidden;
	}

	.top {
		display: flex;
		justify-content: space-between;
		gap: 3rem;
		flex-wrap: wrap;
	}

	.brand-col {
		max-width: 320px;
	}

	.brand-col p {
		margin-top: 1.1rem;
		color: var(--muted);
		font-size: 0.95rem;
	}

	.cols {
		display: flex;
		gap: clamp(2rem, 6vw, 5rem);
		flex-wrap: wrap;
	}

	.cols div {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	h3 {
		font-size: 0.85rem;
		letter-spacing: 0.22em;
		color: var(--accent);
		margin-bottom: 0.4rem;
	}

	.cols a {
		color: var(--muted);
		font-size: 0.95rem;
		transition: color 0.2s ease;
	}

	.cols a:hover {
		color: var(--text);
	}

	.wordmark {
		margin: clamp(2.5rem, 6vw, 4.5rem) 0 1.5rem;
		font-family: var(--display);
		font-weight: 900;
		font-size: clamp(3.4rem, 14vw, 12rem);
		line-height: 0.8;
		letter-spacing: -0.01em;
		text-transform: uppercase;
		white-space: nowrap;
		color: transparent;
		-webkit-text-stroke: 1px rgba(255, 255, 255, 0.16);
		user-select: none;
	}

	.bottom {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.82rem;
	}
</style>
