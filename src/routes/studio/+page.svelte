<script>
	import { ArrowRight, ArrowUpRight, Download } from '@lucide/svelte';

	const facts = [
		{ value: '2', label: 'Teams: publisher and developer' },
		{ value: '3', label: 'Projects: Donote, Cosmic Outlaws, Outlaws: Seized' },
		{ value: '100%', label: 'Offline: Donote sends no network requests' }
	];
</script>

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
			ourselves through our own teams.
		</p>
	</div>
</section>

<section class="section numbers">
	<div class="container nums">
		{#each facts as fact}
			<div class="num-item">
				<strong>{fact.value}</strong>
				<span>{fact.label}</span>
			</div>
		{/each}
	</div>
</section>

<section class="section section-soft teams-section">
	<div class="container">
		<div class="section-head">
			<div>
				<span class="eyebrow">How we are set up</span>
				<h2 class="section-title">Two teams, one label</h2>
			</div>
		</div>

		<div class="teams">
			<article class="card team">
				<span class="role">Publisher</span>
				<h3>Hardline Games</h3>
				<p>
					Hardline Games is the publisher. It handles releases, campaigns, the website and the
					public voice of our games.
				</p>
				<ul>
					<li>Releases and distribution</li>
					<li>Marketing and campaigns like Outlaws: Seized</li>
					<li>This website and the Hardline brand</li>
				</ul>
			</article>

			<article class="card team accent">
				<span class="role">Developer</span>
				<h3>Hardline Central</h3>
				<p>
					Hardline Central, formerly intensedgames, is our development team. It builds the games
					and tools that Hardline Games publishes.
				</p>
				<ul>
					<li>Donote — the idea workspace for game developers</li>
					<li>Cosmic Outlaws — in development</li>
					<li>New games and tools</li>
				</ul>
			</article>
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
			<a class="section-link" href="/games/">View all games <ArrowRight size={17} /></a>
		</div>

		<div class="projects">
			<a class="card project" href="/games/donote/">
				<span class="num">01</span>
				<h3>Donote</h3>
				<p>An offline idea workspace for game developers. Out now for macOS.</p>
				<span class="section-link">View project <ArrowRight size={16} /></span>
			</a>
			<a class="card project" href="/games/cosmic-outlaws/">
				<span class="num">02</span>
				<h3>Cosmic Outlaws</h3>
				<p>A new universe in development at Hardline Central.</p>
				<span class="section-link">View project <ArrowRight size={16} /></span>
			</a>
			<a class="card project" href="/games/outlaws-seized/">
				<span class="num">03</span>
				<h3>Outlaws: Seized</h3>
				<p>A viral campaign with real-world QR codes, inspired by GTA VI.</p>
				<span class="section-link">View project <ArrowRight size={16} /></span>
			</a>
		</div>
	</div>
</section>

<section class="cta-band">
	<div class="container contact-inner">
		<div>
			<span class="eyebrow">Find us</span>
			<h2>Follow the work.</h2>
			<p>We build in public on GitHub. Releases, source code and announcements live there.</p>
		</div>
		<div class="contact-actions">
			<a
				class="btn btn-primary btn-lg"
				href="https://github.com/hardlinegames"
				target="_blank"
				rel="noopener noreferrer"
			>
				Hardline Games on GitHub <ArrowUpRight size={18} />
			</a>
			<a class="btn btn-ghost btn-lg" href="/download/">
				<Download size={18} />
				Get Donote
			</a>
		</div>
	</div>
</section>

<style>
	.numbers {
		padding-top: clamp(28px, 3vw, 44px);
		padding-bottom: clamp(40px, 5vw, 72px);
	}

	.nums {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.num-item {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: clamp(1.3rem, 2.6vw, 2rem);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--bg-card);
	}

	.num-item strong {
		font-family: var(--display);
		font-weight: 900;
		font-size: clamp(2.6rem, 4.4vw, 3.8rem);
		line-height: 1;
		text-transform: uppercase;
		color: var(--text);
	}

	.num-item span {
		color: var(--muted);
		font-size: 0.94rem;
		line-height: 1.55;
	}

	.teams {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.team {
		padding: clamp(1.6rem, 4vw, 2.8rem);
	}

	.team.accent {
		border-color: rgba(255, 91, 31, 0.45);
		background:
			linear-gradient(135deg, rgba(255, 91, 31, 0.12), transparent 60%),
			var(--bg-card);
	}

	.role {
		font-weight: 600;
		font-size: 0.76rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--accent);
	}

	.team h3 {
		font-size: clamp(2.1rem, 3.6vw, 3rem);
		margin: 0.55rem 0 0.9rem;
	}

	.team p {
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.75;
		max-width: 56ch;
	}

	.team ul {
		margin: 1.4rem 0 0;
		padding: 1.2rem 0 0 1.1rem;
		border-top: 1px solid var(--line);
		color: var(--text-2);
		font-size: 0.96rem;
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
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.project {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.65rem;
		padding: clamp(1.4rem, 3vw, 2.2rem);
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.project:hover {
		border-color: rgba(255, 255, 255, 0.3);
		transform: translateY(-4px);
	}

	.num {
		font-weight: 600;
		font-size: 0.8rem;
		letter-spacing: 0.16em;
		color: var(--accent);
	}

	.project h3 {
		font-size: clamp(1.9rem, 3vw, 2.5rem);
	}

	.project p {
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.65;
	}

	.project .section-link {
		margin-top: auto;
		padding-top: 0.8rem;
		font-size: 0.9rem;
		color: var(--accent);
	}

	.cta-band {
		padding: clamp(48px, 6vw, 80px) 0;
		background:
			radial-gradient(ellipse 60% 100% at 15% 50%, rgba(255, 91, 31, 0.18), transparent 65%),
			#0e0e12;
		border-top: 1px solid var(--line);
	}

	.contact-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem 3rem;
		flex-wrap: wrap;
	}

	.contact-inner h2 {
		margin-top: 0.5rem;
		font-size: clamp(2.2rem, 4.4vw, 3.6rem);
	}

	.contact-inner p {
		margin-top: 0.9rem;
		max-width: 520px;
		color: var(--muted);
	}

	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	@media (max-width: 900px) {
		.teams,
		.projects,
		.nums {
			grid-template-columns: 1fr;
		}
	}
</style>
