export const games = [
	{
		slug: 'donote',
		repo: 'hardlinegames/donote',
		download: '/download/',
		title: 'Donote',
		studio: 'Hardline Central',
		status: 'Out now',
		version: 'v6',
		tagline: 'The idea workspace for game developers.',
		excerpt:
			'A macOS desktop app for game developers. Arrange ideas on free boards, think in original quality, and find new combinations with the Idea Finder. 100% offline.',
		description: [
			'Donote is a macOS desktop app for game developers. It gives you free boards with pan and zoom, notes, text blocks and checklists, and a builder that keeps imported images in their original quality.',
			'The Idea Finder combines six game-dev building blocks: genre, world, core mechanic, twist, look and feel, and challenge. Save the ideas you like as notes with pitch, pressure and think questions.',
			'Donote works fully offline. Your workspace stays on your machine, with autosave, undo and redo, five themes, and a canvas that you can shape to your own workflow.'
		],
		image: '/images/games/donote-aurora.webp',
		imageAlt: 'Aurora over a mountain valley, a sample image from Donote',
		logo: '',
		accent: '#c6f24e',
		facts: [
			{ label: 'Platform', value: 'macOS · Apple Silicon & Intel' },
			{ label: 'Version', value: 'v6' },
			{ label: 'Offline', value: '100%' },
			{ label: 'Built with', value: 'Electron 45 · React 19 · TypeScript' }
		],
		link: {
			label: 'Get Donote on GitHub',
			href: 'https://github.com/hardlinegames/donote/releases'
		}
	},
	{
		slug: 'cosmic-outlaws',
		title: 'Cosmic Outlaws',
		studio: 'Hardline Central',
		status: 'In development',
		version: '',
		tagline: 'A new universe is taking shape.',
		excerpt:
			'Cosmic Outlaws is in development at Hardline Central. The brand kit is ready. More details are coming soon.',
		description: [
			'Cosmic Outlaws is a new project from Hardline Central, the development team behind Donote. The brand kit is in place and the team is building the world.',
			'We will share more about the setting, the gameplay and the release when the time is right.'
		],
		image: '',
		imageAlt: '',
		logo: '',
		accent: '#ff5b1f',
		facts: [
			{ label: 'Studio', value: 'Hardline Central' },
			{ label: 'Status', value: 'In development' },
			{ label: 'Publisher', value: 'Hardline Games' }
		],
		link: null
	},
	{
		slug: 'outlaws-seized',
		title: 'Outlaws: Seized',
		studio: 'Hardline Games',
		status: 'Live campaign',
		version: '',
		tagline: 'Seized domains. Real-world QR codes.',
		excerpt:
			'A viral campaign inspired by GTA VI. Scan a QR code and land on a domain that looks like a federal takeover.',
		description: [
			'Outlaws: Seized is a viral campaign inspired by GTA VI. Each QR code leads to a page that looks like a domain seized by the National Bureau of Federal Investigation and the Westhaven Police Department.',
			'Three takeover pages are live: Act of Revenge, Animal Cruelty and Organ Trafficking. More are planned.'
		],
		image: '/outlaws/seized/images/westhaven-police-department.PNG',
		imageAlt: 'Westhaven Police Department seal',
		logo: '',
		accent: '#3b82f6',
		facts: [
			{ label: 'Type', value: 'Viral campaign' },
			{ label: 'Pages live', value: '3' },
			{ label: 'Inspired by', value: 'GTA VI' }
		],
		link: {
			label: 'Open the seized page',
			href: '/outlaws/seized/act-of-revenge.html'
		}
	}
];

export function getGame(slug) {
	return games.find((game) => game.slug === slug);
}
