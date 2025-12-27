import { Project } from "./types";

export const MOCK_PROJECT: Project = {
	id: "proj_ishtar_001",
	name: "Summer_Solstice_25",
	username: "exalok",
	displayName: "Ali Mohsin | The Skeptic’s Journal",
	bio: "Software Engineer • Dental Tech • Polymath\nDeconstructing tech, science & social judgment.\nCurious by nature. Skeptical by design.",
	link: "linktr.ee/exalok",
	avatar: "/avatars/exalok-bw.jpg",
	primaryColor: "#215F96",
	previewTheme: "dark",
	stats: {
		// Simulation
		posts: 189,
		followers: "17.8K",
		following: 662,
		// Analysis
		harmonyScore: 94,
		contrastRatio: "12.4:1",
	},
	gridItems: Array.from({ length: 12 }).map((_, i) => ({
		id: `node_${i}`,
		type: "post",
		placeholderLabel: `NODE_0${i + 1}`,
	})),
};
