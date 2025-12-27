"use client";

import { Sun, Moon, ZoomIn, ZoomOut, RotateCcw, Activity, Sparkles } from "lucide-react";
import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { cn } from "@/lib/utils";

export default function PreviewControls() {
	const previewTheme = useLaboratoryStore((state) => state.previewTheme);
	const setPreviewTheme = useLaboratoryStore((state) => state.setPreviewTheme);
	const zoomLevel = useLaboratoryStore((state) => state.zoomLevel);
	const setZoomLevel = useLaboratoryStore((state) => state.setZoomLevel);
	const { harmonyScore, contrastRatio } = useLaboratoryStore((state) => state.project.stats);

	return (
		<div className="absolute top-0 left-0 right-0 h-14 border-b border-[#1A1A1A] bg-[#050505]/95 backdrop-blur-xl z-50 flex items-center justify-between px-6">
			{/* 1. THEME TOGGLE */}
			<div className="flex items-center gap-4">
				<div className="flex bg-[#0D0D0D] border border-[#1A1A1A] p-0.5 rounded-sm">
					<button
						onClick={() => setPreviewTheme("light")}
						className={cn("p-1.5 transition-all", previewTheme === "light" ? "bg-[#215F96] text-white shadow-sm" : "text-[#404040] hover:text-[#808080]")}
					>
						<Sun size={12} />
					</button>
					<button
						onClick={() => setPreviewTheme("dark")}
						className={cn("p-1.5 transition-all", previewTheme === "dark" ? "bg-[#215F96] text-white shadow-sm" : "text-[#404040] hover:text-[#808080]")}
					>
						<Moon size={12} />
					</button>
				</div>
			</div>

			{/* 2. AURA ANALYTICS (The HUD) */}
			<div className="hidden lg:flex items-center gap-8 border-x border-[#1A1A1A] px-10 h-full">
				<div className="flex items-center gap-3">
					<Sparkles size={12} className="text-[#215F96]" />
					<div className="flex flex-col">
						<span className="text-[8px] font-mono text-[#404040] uppercase tracking-widest">Harmony</span>
						<span className="text-xs font-display font-bold text-[#F5F5F5] italic leading-none">{harmonyScore}%</span>
					</div>
				</div>
				<div className="flex items-center gap-3">
					<Activity size={12} className="text-[#215F96]" />
					<div className="flex flex-col">
						<span className="text-[8px] font-mono text-[#404040] uppercase tracking-widest">Contrast</span>
						<span className="text-xs font-display font-bold text-[#F5F5F5] italic leading-none">{contrastRatio}</span>
					</div>
				</div>
			</div>

			{/* 3. ZOOM CONTROLS */}
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-3 bg-[#0D0D0D] border border-[#1A1A1A] px-3 py-1.5 rounded-sm">
					<button onClick={() => setZoomLevel(zoomLevel - 0.1)} className="text-[#404040] hover:text-[#F5F5F5]">
						<ZoomOut size={14} />
					</button>
					<span className="text-[10px] font-mono text-[#F5F5F5] min-w-[35px] text-center">{Math.round(zoomLevel * 100)}%</span>
					<button onClick={() => setZoomLevel(zoomLevel + 0.1)} className="text-[#404040] hover:text-[#F5F5F5]">
						<ZoomIn size={14} />
					</button>
					<button onClick={() => setZoomLevel(1)} className="ml-2 pl-2 border-l border-[#1A1A1A] text-[#404040] hover:text-[#215F96] transition-colors">
						<RotateCcw size={12} />
					</button>
				</div>
			</div>
		</div>
	);
}
