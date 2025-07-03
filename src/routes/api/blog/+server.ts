import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { Blog } from '$lib/server/db/schema';

export async function GET() {
	try {
		const blogs = await db.select().from(Blog);
		return json(blogs);
	} catch (error) {
		return json({ message: 'Failed to fetch blogs', error }, { status: 500 });
	}
}