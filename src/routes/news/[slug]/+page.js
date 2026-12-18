import { error } from '@sveltejs/kit';
import { posts, getPost } from '$lib/news.js';

export function entries() {
	return posts.map((post) => ({ slug: post.slug }));
}

export function load({ params }) {
	const post = getPost(params.slug);
	if (!post) error(404, 'Post not found');

	const index = posts.findIndex((item) => item.slug === params.slug);
	const more = [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 3);

	return { post, more };
}
