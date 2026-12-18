<script>
	import { ChevronLeft, ChevronRight, Download, ArrowRight, Pause, Play } from '@lucide/svelte';

	const slides = [
		{
			id: 'donote',
			eyebrow: 'Out now · macOS',
			title: 'The idea workspace for game developers.',
			text: 'Donote gives you one calm place to collect ideas, connect them and turn them into something you can build. 100% offline.',
			primary: { label: 'Download Donote', href: '/download/', icon: 'download' },
			secondary: { label: 'Learn more', href: '/games/donote/' },
			image: '/images/games/donote-aurora.webp',
			imageAlt: 'Aurora over a mountain valley, a sample image from Donote',
			theme: 'donote'
		},
		{
			id: 'cosmic-outlaws',
			eyebrow: 'In development',
			title: 'A new universe is taking shape.',
			text: 'Cosmic Outlaws is in development at Hardline Central, our own development team. The brand kit is ready and the team is building the world.',
			primary: { label: 'See Cosmic Outlaws', href: '/games/cosmic-outlaws/' },
			secondary: { label: 'Read the news', href: '/news/' },
			image: '',
			imageAlt: '',
			theme: 'cosmic'
		},
		{
			id: 'outlaws-seized',
			eyebrow: 'Live campaign',
			title: 'Seized domains. Real-world QR codes.',
			text: 'Outlaws: Seized is a viral campaign inspired by GTA VI. Scan a QR code and land on a page that looks like a federal takeover.',
			primary: { label: 'Open the campaign', href: '/games/outlaws-seized/' },
			secondary: { label: 'View all games', href: '/games/' },
			image: '',
			imageAlt: '',
			theme: 'outlaws'
		}
	];

	let index = $state(0);
	let paused = $state(false);
	let reduced = $state(false);

	const total = slides.length;

	$effect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => (reduced = mq.matches);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	});

	$effect(() => {
		const current = index;
		if (paused || reduced) return;
		const id = setInterval(() => {
			index = (current + 1) % total;
		}, 7000);
		return () => clearInterval(id);
	});

	function go(next) {
		index = (next + total) % total;
	}

	function onKeydown(event) {
		if (event.key === 'ArrowLeft') go(index - 1);
		if (event.key === 'ArrowRight') go(index + 1);
	}

	const pad = (n) => String(n).padStart(2, '0');
</script>

<section class="hero" aria-roledescription="carousel" aria-label="Featured Hardline projects">
	{#each slides as slide, i}
		<div
			class="slide-bg theme-{slide.theme}"
			class:active={i === index}
			aria-hidden="true"
		>
			{#if slide.image}
				<img src={slide.image} alt="" />
			{/if}
		</div>
	{/each}
	<div class="shade" aria-hidden="true"></div>

	<div class="container inner">
		<div class="content" aria-live="polite">
			{#each slides as slide, i}
				{#if i === index}
					<div class="copy">
						<span class="eyebrow">{slide.eyebrow}</span>
						<h1>{slide.title}</h1>
						<p>{slide.text}</p>
						<div class="cta">
							<a class="btn btn-primary btn-lg" href={slide.primary.href}>
								{#if slide.primary.icon === 'download'}
									<Download size={18} />
								{/if}
								{slide.primary.label}
							</a>
							<a class="btn btn-ghost btn-lg" href={slide.secondary.href}>
								{slide.secondary.label}
								<ArrowRight size={17} />
							</a>
						</div>
					</div>
				{/if}
			{/each}
		</div>

		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div class="controls" role="group" aria-label="Slideshow controls" onkeydown={onKeydown}>
			<div class="arrows">
				<button type="button" aria-label="Previous slide" onclick={() => go(index - 1)}>
					<ChevronLeft size={20} />
				</button>
				<button type="button" aria-label="Next slide" onclick={() => go(index + 1)}>
					<ChevronRight size={20} />
				</button>
			</div>

			<div class="dots" role="tablist" aria-label="Choose slide">
				{#each slides as slide, i}
					<button
						type="button"
						role="tab"
						aria-selected={i === index}
						aria-label={`Slide ${i + 1}: ${slide.eyebrow}`}
						class:active={i === index}
						onclick={() => go(i)}
					></button>
				{/each}
			</div>

			<span class="counter" aria-hidden="true">{pad(index + 1)} / {pad(total)}</span>

			<button
				class="toggle"
				type="button"
				aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
				onclick={() => (paused = !paused)}
			>
				{#if paused}
					<Play size={18} />
				{:else}
					<Pause size={18} />
				{/if}
			</button>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: min(92vh, 860px);
		display: flex;
		align-items: flex-end;
		padding: calc(var(--nav-h) + 3rem) 0 clamp(1.6rem, 4vh, 2.6rem);
		overflow: hidden;
		isolation: isolate;
		background: var(--bg);
	}

	.slide-bg {
		position: absolute;
		inset: 0;
		z-index: -2;
		opacity: 0;
		transition: opacity 0.7s ease;
	}

	.slide-bg.active {
		opacity: 1;
	}

	.slide-bg img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.03);
	}

	.theme-cosmic {
		background:
			radial-gradient(circle at 78% 22%, rgba(255, 91, 31, 0.45), transparent 42%),
			radial-gradient(circle at 18% 80%, rgba(64, 96, 220, 0.4), transparent 52%),
			radial-gradient(1px 1px at 15% 25%, rgba(255, 255, 255, 0.8), transparent),
			radial-gradient(1.5px 1.5px at 42% 16%, rgba(255, 255, 255, 0.7), transparent),
			radial-gradient(1px 1px at 63% 44%, rgba(255, 255, 255, 0.6), transparent),
			radial-gradient(1.5px 1.5px at 82% 72%, rgba(255, 255, 255, 0.7), transparent),
			radial-gradient(1px 1px at 30% 66%, rgba(255, 255, 255, 0.5), transparent),
			linear-gradient(140deg, #1a1622 0%, #0b0b0e 70%);
	}

	.theme-outlaws {
		background:
			radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.4), transparent 45%),
			radial-gradient(circle at 20% 85%, rgba(10, 22, 50, 0.9), transparent 60%),
			linear-gradient(140deg, #121a2c 0%, #07080c 70%);
	}

	.shade {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			linear-gradient(180deg, rgba(11, 11, 14, 0.7) 0%, rgba(11, 11, 14, 0.12) 30%, rgba(11, 11, 14, 0.72) 72%, var(--bg) 100%),
			linear-gradient(90deg, rgba(11, 11, 14, 0.88) 0%, rgba(11, 11, 14, 0.35) 55%, rgba(11, 11, 14, 0) 100%);
	}

	.inner {
		position: relative;
		width: 100%;
	}

	.copy {
		max-width: 780px;
		animation: rise 0.5s ease both;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	h1 {
		margin: 1rem 0 1.2rem;
		font-size: clamp(3rem, 7.4vw, 6.4rem);
		font-weight: 900;
		line-height: 0.9;
		max-width: 16ch;
	}

	.copy p {
		max-width: 580px;
		font-size: clamp(1.02rem, 1.35vw, 1.16rem);
		line-height: 1.7;
		color: var(--text-2);
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-top: clamp(2rem, 5vh, 3.4rem);
	}

	.arrows {
		display: flex;
		gap: 0.5rem;
	}

	.arrows button,
	.toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
		background: rgba(11, 11, 14, 0.45);
		color: var(--text);
		cursor: pointer;
		transition:
			background 0.2s ease,
			border-color 0.2s ease;
	}

	.arrows button:hover,
	.toggle:hover {
		background: rgba(255, 255, 255, 0.12);
		border-color: #ffffff;
	}

	.dots {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.dots button {
		width: 26px;
		height: 4px;
		padding: 0;
		border: 0;
		border-radius: 2px;
		background: rgba(255, 255, 255, 0.28);
		cursor: pointer;
		transition:
			background 0.2s ease,
			width 0.2s ease;
	}

	.dots button.active {
		width: 40px;
		background: var(--accent);
	}

	.counter {
		font-family: var(--body);
		font-weight: 500;
		font-size: 0.82rem;
		letter-spacing: 0.08em;
		color: var(--muted);
	}

	.toggle {
		margin-left: auto;
	}

	@media (max-width: 640px) {
		.hero {
			min-height: 88vh;
		}

		.counter {
			display: none;
		}
	}
</style>
