import { error } from '@sveltejs/kit';
import { games, getGame } from '$lib/games.js';

export function entries() {
	return games.map((game) => ({ slug: game.slug }));
}

export function load({ params }) {
	const game = getGame(params.slug);
	if (!game) error(404, 'Game not found');

	return {
		game,
		others: games.filter((item) => item.slug !== params.slug)
	};
}
