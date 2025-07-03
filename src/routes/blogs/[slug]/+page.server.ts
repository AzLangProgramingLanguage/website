import { Blog } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async ({ params }: { params: { slug: string } }) => {
    return {
        data: await db.select().from(Blog).where(eq(Blog.slug, params.slug)).limit(1)
    };
};