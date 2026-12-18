<script>
	import { page } from '$app/state';
	import Logo from './Logo.svelte';
	import { ArrowUpRight, Download, Menu, X } from '@lucide/svelte';

	let open = $state(false);
	let scrolled = $state(false);

	const links = [
		{ href: '/games/', label: 'Games' },
		{ href: '/news/', label: 'News' },
		{ href: '/download/', label: 'Download' },
		{ href: '/studio/', label: 'Studio' },
		{ href: '/support/', label: 'Support' }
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
				aria-label="Hardline Games on GitHub"
			>
				<ArrowUpRight size={17} />
			</a>
			<a class="btn btn-primary nav-download" href="/download/">
				<Download size={16} />
				Download
			</a>
			<button
				class="burger"
				type="button"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				{#if open}
					<X size={22} />
				{:else}
					<Menu size={22} />
				{/if}
			</button>
		</div>
	</div>

	{#if open}
		<nav class="mobile" aria-label="Mobile">
			{#each links as link}
				<a href={link.href} class:active={isActive(link.href)}>{link.label}</a>
			{/each}
			<a class="btn btn-primary mobile-cta" href="/download/">
				<Download size={17} />
				Download Donote
			</a>
			<a
				class="mobile-gh"
				href="https://github.com/hardlinegames"
				target="_blank"
				rel="noopener noreferrer"
			>
				Hardline Games on GitHub <ArrowUpRight size={16} />
			</a>
		</nav>
	{/if}
</header>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		min-height: var(--nav-h);
		background: linear-gradient(180deg, rgba(11, 11, 14, 0.78), rgba(11, 11, 14, 0.25));
		transition:
			background 0.25s ease,
			border-color 0.25s ease;
		border-bottom: 1px solid transparent;
	}

	.nav.scrolled,
	.nav.open {
		background: rgba(11, 11, 14, 0.92);
		backdrop-filter: blur(14px);
		border-bottom-color: var(--line);
	}

	.nav-inner {
		height: var(--nav-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
	}

	.links {
		display: flex;
		align-items: center;
		gap: clamp(1.1rem, 2.4vw, 2.2rem);
		margin-left: auto;
	}

	.links a {
		font-family: var(--body);
		font-weight: 500;
		font-size: 0.95rem;
		color: var(--text-2);
		position: relative;
		padding: 0.45rem 0;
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
		gap: 0.6rem;
	}

	.github {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		border-radius: var(--radius-sm);
		color: var(--text-2);
		border: 1px solid var(--line);
		transition:
			color 0.2s ease,
			border-color 0.2s ease;
	}

	.github:hover {
		color: var(--text);
		border-color: var(--line-strong);
	}

	.nav-download {
		padding: 0.6rem 1.05rem;
		font-size: 0.9rem;
	}

	.burger {
		display: none;
		width: 40px;
		height: 40px;
		padding: 0;
		background: transparent;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		cursor: pointer;
		align-items: center;
		justify-content: center;
	}

	.mobile {
		display: none;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.6rem var(--pad) 1.5rem;
		background: rgba(11, 11, 14, 0.98);
		border-bottom: 1px solid var(--line);
	}

	.mobile > a:not(.btn) {
		font-family: var(--display);
		font-weight: 700;
		font-size: 1.5rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		padding: 0.65rem 0;
		border-bottom: 1px solid var(--line);
		color: var(--muted);
	}

	.mobile > a.active,
	.mobile > a:hover {
		color: var(--text);
	}

	.mobile .mobile-cta {
		margin-top: 1.1rem;
	}

	.mobile .mobile-gh {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 0.9rem;
		border-bottom: 0;
		font-family: var(--body);
		font-weight: 500;
		font-size: 0.92rem;
		letter-spacing: 0;
		text-transform: none;
	}

	@media (max-width: 900px) {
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

	@media (max-width: 520px) {
		.nav-download {
			display: none;
		}
	}
</style>
