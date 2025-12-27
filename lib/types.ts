import { z } from "zod";

// --- Sub-Schemas ---

export const GridItemTypeSchema = z.enum(["post", "puzzle-part", "empty"]);
export type GridItemType = z.infer<typeof GridItemTypeSchema>;

export const GridItemSchema = z.object({
	id: z.string(),
	type: GridItemTypeSchema,
	imageUrl: z.string().optional(),
	placeholderLabel: z.string(), // Required for our Monolith placeholders
	puzzleData: z
		.object({
			parentId: z.string(),
			index: z.number(),
			totalParts: z.number(),
		})
		.optional(),
});
export type GridItem = z.infer<typeof GridItemSchema>;

// Unified Stats: Combining Simulation + Analysis
export const ProjectStatsSchema = z.object({
	// Instagram Simulation Data
	posts: z.number(),
	followers: z.string(),
	following: z.number(),
	// Ishtar Analytical Data
	harmonyScore: z.number().min(0).max(100),
	contrastRatio: z.string(),
});
export type ProjectStats = z.infer<typeof ProjectStatsSchema>;

// --- Main Project Schema ---

export const ProjectSchema = z.object({
	id: z.string(),
	name: z.string(), // Internal project name
	username: z.string(), // IG Handle (@...)
	displayName: z.string(), // IG Display Name
	bio: z.string(),
	link: z.string(),
	avatar: z.string().optional(),
	primaryColor: z.string(),
	previewTheme: z.enum(["dark", "light"]),
	stats: ProjectStatsSchema,
	gridItems: z.array(GridItemSchema),
});
export type Project = z.infer<typeof ProjectSchema>;

// Brand is now essentially a template or a subset of a Project
export type Brand = Pick<Project, "username" | "displayName" | "bio" | "link" | "avatar" | "stats">;
