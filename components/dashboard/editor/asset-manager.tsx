"use client";

import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { Upload, Maximize, Scissors, Layers, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AssetManager() {
	const activeId = useLaboratoryStore((state) => state.selection.id);

	return (
		<div className="space-y-12">
			<header className="space-y-2">
				<h2 className="text-4xl font-display font-black text-[#F5F5F5] italic tracking-tighter uppercase">Asset Manager</h2>
				<p className="text-[#404040] text-xs font-mono uppercase tracking-widest">Targeting node: {activeId}</p>
			</header>

			{/* UPLOAD ZONE */}
			<div className="p-12 border-2 border-dashed border-[#1A1A1A] hover:border-[#215F96]/40 transition-all flex flex-col items-center justify-center gap-4 bg-[#080808] group cursor-pointer">
				<div className="w-16 h-16 rounded-full bg-[#0D0D0D] border border-[#1A1A1A] flex items-center justify-center group-hover:scale-110 transition-transform">
					<Upload size={20} className="text-[#215F96]" />
				</div>
				<p className="text-[10px] font-mono text-[#404040] uppercase tracking-widest">Bind Image to Node</p>
			</div>

			{/* TRANSFORM TOOLS */}
			<div className="space-y-8">
				<h4 className="text-[10px] text-[#215F96] font-mono uppercase tracking-[0.4em] border-b border-[#1A1A1A] pb-2">Synthesis_Parameters</h4>

				<div className="space-y-6">
					{/* Dimension Sliders UI Only */}
					{[
						{ l: "Scale", v: "100%" },
						{ l: "Rotate", v: "0°" },
						{ l: "Contrast", v: "1.2" },
					].map((s) => (
						<div key={s.l} className="space-y-3">
							<div className="flex justify-between items-center font-mono text-[9px] uppercase">
								<span className="text-[#404040]">{s.l}</span>
								<span className="text-[#F5F5F5]">{s.v}</span>
							</div>
							<div className="h-[2px] w-full bg-[#1A1A1A]">
								<div className="h-full bg-[#215F96] w-1/2" />
							</div>
						</div>
					))}
				</div>

				{/* Mode Toggles */}
				<div className="grid grid-cols-2 gap-4">
					<button className="flex items-center gap-3 p-4 border border-[#215F96] bg-[#215F96]/5">
						<Maximize size={14} className="text-[#215F96]" />
						<span className="text-[9px] font-bold text-[#F5F5F5] uppercase tracking-widest">Fit to Slot</span>
					</button>
					<button className="flex items-center gap-3 p-4 border border-[#1A1A1A] opacity-40">
						<Layers size={14} />
						<span className="text-[9px] font-bold text-[#F5F5F5] uppercase tracking-widest">Puzzle Slice</span>
					</button>
				</div>
			</div>
		</div>
	);
}
