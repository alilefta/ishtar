import { create } from "zustand";
import { Project, GridItem } from "@/lib/types";
import { MOCK_PROJECT } from "@/lib/mock-data";

export type SelectionType = "IDENTITY" | "GRID_ITEM" | "GLOBAL";

interface LaboratoryState {
	project: Project;
	activeSlotId: string | null;
	zoomLevel: number;
	setZoomLevel: (zoom: number) => void;
	applyZoom: (delta: number) => void;
	previewTheme: "dark" | "light";
	setPreviewTheme: (theme: "dark" | "light") => void;

	// Actions
	setBio: (bio: string) => void;
	setPrimaryColor: (color: string) => void;
	updateGridItem: (id: string, updates: Partial<GridItem>) => void;
	setActiveSlot: (id: string | null) => void;
	calculateAura: () => void;

	selection: {
		type: SelectionType;
		id: string | null;
	};
	setSelection: (type: SelectionType, id: string | null) => void;
}

export const useLaboratoryStore = create<LaboratoryState>((set) => ({
	project: MOCK_PROJECT,
	activeSlotId: null,

	setBio: (bio) =>
		set((state) => ({
			project: { ...state.project, bio },
		})),

	setPrimaryColor: (primaryColor) =>
		set((state) => ({
			project: { ...state.project, primaryColor },
		})),

	setActiveSlot: (id) => set({ activeSlotId: id }),

	updateGridItem: (id, updates) =>
		set((state) => ({
			project: {
				...state.project,
				gridItems: state.project.gridItems.map((item) => (item.id === id ? { ...item, ...updates } : item)),
			},
		})),

	calculateAura: () =>
		set((state) => {
			// Logic for fake aesthetic calculation
			const newScore = Math.floor(Math.random() * 20) + 80;
			return {
				project: {
					...state.project,
					stats: { ...state.project.stats, harmonyScore: newScore },
				},
			};
		}),

	previewTheme: "dark",
	setPreviewTheme: (theme) => set({ previewTheme: theme }),
	zoomLevel: 1,
	setZoomLevel: (zoom) => set({ zoomLevel: zoom }),
	applyZoom: (delta: number) =>
		set((state) => ({
			zoomLevel: Math.max(0.4, Math.min(state.zoomLevel + delta, 2.5)),
		})),

	selection: { type: "GLOBAL", id: null },
	setSelection: (type, id) => set({ selection: { type, id } }),
}));
