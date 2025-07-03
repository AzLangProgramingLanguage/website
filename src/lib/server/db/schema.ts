import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const Blog = sqliteTable('blog', {
	id: integer('id').primaryKey(),
	title: text("title").notNull(),
	image: text("image").notNull(),
	titleImage: text("title_image").notNull(),
	titleImageAlt: text("title_image_alt").notNull(),
	slug: text("slug").notNull().unique(),
	description: text("description").notNull(),
	content: text("content").notNull(),
	createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
	updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
