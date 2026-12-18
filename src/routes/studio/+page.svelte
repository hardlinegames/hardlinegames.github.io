<svelte:head>
	<title>Studio — Hardline Games</title>
	<meta
		name="description"
		content="Hardline Games is a game development publisher. Hardline Central, formerly intensedgames, is our development team."
	/>
</svelte:head>

<section class="page-head">
	<div class="container">
		<span class="eyebrow">The studio</span>
		<h1>We publish.<br />We build.</h1>
		<p>
			Hardline Games is a game development publisher. We publish games, and we also develop them
			ourselves through our own teams — a model close to Rockstar Games.
		</p>
	</div>
</section>

<section class="section">
	<div class="container teams">
		<div class="team">
			<span class="role">Publisher</span>
			<h2>Hardline Games</h2>
			<p>
				Hardline Games is the publisher. It handles releases, campaigns, the website and the
				public voice of our games.
			</p>
			<ul>
				<li>Releases and distribution</li>
				<li>Marketing and campaigns like Outlaws: Seized</li>
				<li>This website and the Hardline brand</li>
			</ul>
		</div>

		<div class="team accent">
			<span class="role">Developer</span>
			<h2>Hardline Central</h2>
			<p>
				Hardline Central, formerly intensedgames, is our development team. It builds the games
				and tools that Hardline Games publishes.
			</p>
			<ul>
				<li>Donote — the idea workspace for game developers</li>
				<li>Cosmic Outlaws — in development</li>
				<li>New games and tools</li>
			</ul>
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">What we make</span>
				<h2 class="section-title">Our projects</h2>
			</div>
			<a class="section-link" href="/games/">All games <span aria-hidden="true">→</span></a>
		</div>

		<div class="projects">
			<a href="/games/donote/">
				<span class="num">01</span>
				<h3>Donote</h3>
				<p>An offline idea workspace for game developers. Out now for macOS.</p>
			</a>
			<a href="/games/cosmic-outlaws/">
				<span class="num">02</span>
				<h3>Cosmic Outlaws</h3>
				<p>A new universe in development at Hardline Central.</p>
			</a>
			<a href="/games/outlaws-seized/">
				<span class="num">03</span>
				<h3>Outlaws: Seized</h3>
				<p>A viral campaign with real-world QR codes, inspired by GTA VI.</p>
			</a>
		</div>
	</div>
</section>

<section class="section contact">
	<div class="container contact-inner">
		<div>
			<span class="eyebrow">Find us</span>
			<h2 class="section-title">Follow the work.</h2>
			<p>
				We build in public on GitHub. Releases, source code and announcements live there.
			</p>
		</div>
		<a
			class="btn btn-primary"
			href="https://github.com/hardlinegames"
			target="_blank"
			rel="noopener noreferrer"
		>
			Hardline Games on GitHub <span aria-hidden="true">↗</span>
		</a>
	</div>
</section>

<style>
	.page-head {
		padding: calc(var(--nav-h) + clamp(3.5rem, 8vw, 6rem)) 0 clamp(2.5rem, 5vw, 4rem);
		border-bottom: 1px solid var(--line);
		background:
			radial-gradient(circle at 85% 0%, rgba(255, 91, 31, 0.16), transparent 45%),
			var(--bg);
	}

	h1 {
		font-size: clamp(3.2rem, 8.5vw, 7rem);
		line-height: 0.86;
		margin: 0.8rem 0 1.2rem;
	}

	.page-head p {
		color: #d6d3cc;
		max-width: 640px;
		font-size: clamp(1.02rem, 1.4vw, 1.18rem);
		line-height: 1.7;
	}

	.teams {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
	}

	.team {
		padding: clamp(1.6rem, 4vw, 3rem);
		border: 1px solid var(--line);
		background: var(--bg-card);
	}

	.team.accent {
		border-color: rgba(255, 91, 31, 0.45);
		background:
			linear-gradient(135deg, rgba(255, 91, 31, 0.12), transparent 60%),
			var(--bg-card);
	}

	.role {
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.85rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.team h2 {
		font-size: clamp(2.2rem, 4vw, 3.2rem);
		margin: 0.6rem 0 1rem;
	}

	.team p {
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.75;
	}

	.team ul {
		margin: 1.4rem 0 0;
		padding: 1.2rem 0 0 1.1rem;
		border-top: 1px solid var(--line);
		color: #d6d3cc;
		font-size: 0.95rem;
	}

	.team li + li {
		margin-top: 0.5rem;
	}

	.team li::marker {
		color: var(--accent);
	}

	.projects {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.6rem);
	}

	.projects a {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		padding: clamp(1.4rem, 3vw, 2.2rem);
		border: 1px solid var(--line);
		background: var(--bg-card);
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.projects a:hover {
		border-color: var(--accent);
		transform: translateY(-4px);
	}

	.num {
		font-family: var(--display);
		font-weight: 700;
		font-size: 0.9rem;
		letter-spacing: 0.2em;
		color: var(--accent);
	}

	.projects h3 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
	}

	.projects p {
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.65;
	}

	.contact-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		flex-wrap: wrap;
	}

	.contact p {
		margin-top: 1rem;
		color: var(--muted);
		max-width: 520px;
	}

	@media (max-width: 860px) {
		.teams,
		.projects {
			grid-template-columns: 1fr;
		}
	}
</style>
