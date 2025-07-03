import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { Blog } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

// GET - Tüm blogları getir
export async function GET({ params }: { params: { slug: string } }) {
    try {
        const blogs = await db.select().from(Blog).where(eq(Blog.slug, params.slug));
        return json(blogs);
    } catch (error) {
        return json({ message: 'Failed to fetch blogs', error }, { status: 500 });
    }
}