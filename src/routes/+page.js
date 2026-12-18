import { posts } from '$lib/news.js';
import { games } from '$lib/games.js';

export function load() {
	return {
		posts: posts.slice(0, 4),
		games
	};
}
