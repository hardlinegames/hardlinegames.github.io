<script>
	import Logo from './Logo.svelte';
	import { ArrowUpRight, Download } from '@lucide/svelte';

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
				<a class="btn btn-primary" href="/download/">
					<Download size={17} />
					Download Donote
				</a>
			</div>

			<div class="cols">
				<div>
					<h3>Explore</h3>
					<a href="/games/">Games</a>
					<a href="/news/">News</a>
					<a href="/download/">Download</a>
					<a href="/studio/">Studio</a>
					<a href="/support/">Support</a>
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
						GitHub <ArrowUpRight size={15} />
					</a>
					<a
						href="https://github.com/hardlinegames/donote/releases"
						target="_blank"
						rel="noopener noreferrer"
					>
						Donote releases <ArrowUpRight size={15} />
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
		background: #070709;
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
		max-width: 340px;
	}

	.brand-col p {
		margin-top: 1.1rem;
		margin-bottom: 1.5rem;
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.65;
	}

	.cols {
		display: flex;
		gap: clamp(2rem, 6vw, 5rem);
		flex-wrap: wrap;
	}

	.cols div {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.55rem;
	}

	h3 {
		font-family: var(--body);
		font-weight: 600;
		font-size: 0.74rem;
		letter-spacing: 0.16em;
		color: var(--muted);
		margin-bottom: 0.4rem;
	}

	.cols a {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		color: var(--text-2);
		font-size: 0.95rem;
		transition: color 0.2s ease;
	}

	.cols a:hover {
		color: var(--accent);
	}

	.wordmark {
		margin: clamp(2.5rem, 6vw, 4.5rem) 0 1.5rem;
		font-family: var(--display);
		font-weight: 900;
		font-size: clamp(3.2rem, 14vw, 12rem);
		line-height: 0.8;
		letter-spacing: -0.01em;
		text-transform: uppercase;
		white-space: nowrap;
		color: transparent;
		-webkit-text-stroke: 1px rgba(255, 255, 255, 0.11);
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
