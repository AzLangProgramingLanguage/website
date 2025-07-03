import { Blog } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';

export const load: PageServerLoad = async () => {
    return {
        data: await db.select().from(Blog)
    };
};