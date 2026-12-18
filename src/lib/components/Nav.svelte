<script>
	import { page } from '$app/state';
	import Logo from './Logo.svelte';

	let open = $state(false);
	let scrolled = $state(false);

	const links = [
		{ href: '/news/', label: 'News' },
		{ href: '/games/', label: 'Games' },
		{ href: '/studio/', label: 'Studio' }
	];

	function isActive(href) {
		return page.url.pathname.startsWith(href);
	}

	$effect(() => {
		const onScroll = () => (scrolled = window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	$effect(() => {
		page.url.pathname;
		open = false;
	});
</script>

<header class="nav" class:scrolled class:open>
	<div class="nav-inner container">
		<a class="brand" href="/" aria-label="Hardline Games home">
			<Logo />
		</a>

		<nav class="links" aria-label="Main">
			{#each links as link}
				<a href={link.href} class:active={isActive(link.href)}>{link.label}</a>
			{/each}
		</nav>

		<div class="actions">
			<a
				class="github"
				href="https://github.com/hardlinegames"
				target="_blank"
				rel="noopener noreferrer"
			>
				GitHub <span aria-hidden="true">↗</span>
			</a>
			<button
				class="burger"
				type="button"
				aria-label="Toggle menu"
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				<span></span>
				<span></span>
			</button>
		</div>
	</div>

	{#if open}
		<nav class="mobile" aria-label="Mobile">
			{#each links as link}
				<a href={link.href} class:active={isActive(link.href)}>{link.label}</a>
			{/each}
			<a href="https://github.com/hardlinegames" target="_blank" rel="noopener noreferrer">
				GitHub <span aria-hidden="true">↗</span>
			</a>
		</nav>
	{/if}
</header>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		height: var(--nav-h);
		background: linear-gradient(180deg, rgba(8, 9, 11, 0.7), rgba(8, 9, 11, 0));
		transition:
			background 0.25s ease,
			border-color 0.25s ease;
		border-bottom: 1px solid transparent;
	}

	.nav.scrolled,
	.nav.open {
		background: rgba(8, 9, 11, 0.9);
		backdrop-filter: blur(14px);
		border-bottom-color: var(--line);
	}

	.nav-inner {
		height: var(--nav-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
	}

	.links {
		display: flex;
		align-items: center;
		gap: clamp(1.4rem, 3vw, 2.8rem);
		margin-left: auto;
	}

	.links a,
	.github {
		font-family: var(--display);
		font-weight: 700;
		font-size: 1.05rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--muted);
		position: relative;
		padding: 0.4rem 0;
		transition: color 0.2s ease;
	}

	.links a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -2px;
		height: 2px;
		background: var(--accent);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.25s ease;
	}

	.links a:hover,
	.github:hover,
	.links a.active {
		color: var(--text);
	}

	.links a.active::after,
	.links a:hover::after {
		transform: scaleX(1);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.github {
		padding: 0.55rem 0.95rem;
		border: 1px solid var(--line-strong);
		color: var(--text);
		font-size: 0.9rem;
	}

	.github:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	.burger {
		display: none;
		width: 42px;
		height: 42px;
		padding: 0;
		background: transparent;
		border: 1px solid var(--line-strong);
		cursor: pointer;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		gap: 6px;
	}

	.burger span {
		display: block;
		width: 18px;
		height: 2px;
		background: var(--text);
		transition: transform 0.2s ease;
	}

	.open .burger span:first-child {
		transform: translateY(4px) rotate(45deg);
	}

	.open .burger span:last-child {
		transform: translateY(-4px) rotate(-45deg);
	}

	.mobile {
		display: none;
		flex-direction: column;
		padding: 0.5rem var(--pad) 1.5rem;
		background: rgba(8, 9, 11, 0.97);
		border-bottom: 1px solid var(--line);
	}

	.mobile a {
		font-family: var(--display);
		font-weight: 700;
		font-size: 1.6rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--line);
		color: var(--muted);
	}

	.mobile a.active,
	.mobile a:hover {
		color: var(--text);
	}

	@media (max-width: 860px) {
		.links {
			display: none;
		}

		.burger {
			display: inline-flex;
		}

		.mobile {
			display: flex;
		}

		.github {
			display: none;
		}
	}
</style>
