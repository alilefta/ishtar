"use client";

import React, { useState } from "react";
import { Plus, Maximize2, Share2, Info } from "lucide-react";

export default function GridTestingTool() {
	const [activeTemplate, setActiveTemplate] = useState("puzzle");

	return (
		<div className="w-full max-w-sm relative group">
			{/* GLOW EFFECT BEHIND THE DEVICE */}
			<div className="absolute inset-[-20px] bg-[#215F96] opacity-0 group-hover:opacity-10 blur-[60px] transition-opacity duration-700" />

			<div className="relative bg-[#050505] border border-[#1A1A1A] shadow-2xl overflow-hidden">
				{/* TOP STATUS BAR */}
				<div className="h-10 border-b border-[#1A1A1A] flex items-center justify-between px-4 bg-[#0D0D0D]">
					<div className="flex gap-1.5">
						<div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
						<div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
					</div>
					<span className="text-[8px] font-mono text-[#404040] tracking-widest">GATEWAY_CONNECTED</span>
				</div>

				{/* PROFILE HEADER SIMULATION */}
				<div className="p-6 space-y-6">
					<div className="flex items-center gap-6">
						<div className="relative group">
							<div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#215F96] to-[#0D0D0D] p-[1px] transition-transform duration-500 group-hover:rotate-180">
								<div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
									<div className="w-12 h-12 bg-[#0D0D0D] rounded-full border border-dashed border-[#215F96]/50 animate-spin-slow" />
								</div>
							</div>
							<Plus size={12} className="absolute bottom-1 right-1 bg-[#215F96] text-white rounded-full p-0.5" />
						</div>

						<div className="flex-1 space-y-3">
							<div className="h-3 w-28 bg-[#F5F5F5]/10" />
							<div className="flex gap-4">
								<div className="h-2 w-12 bg-[#1A1A1A]" />
								<div className="h-2 w-12 bg-[#1A1A1A]" />
								<div className="h-2 w-12 bg-[#1A1A1A]" />
							</div>
						</div>
					</div>

					<div className="space-y-2">
						<div className="h-2 w-full bg-[#0D0D0D]" />
						<div className="h-2 w-2/3 bg-[#0D0D0D]" />
					</div>
				</div>

				{/* THE TESTING GRID */}
				<div className={`grid ${activeTemplate === "puzzle" ? "grid-cols-3" : "grid-cols-3"} gap-[1px] bg-[#1A1A1A] relative`}>
					{/* SCANNING LINE EFFECT */}
					<div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#215F96]/50 to-transparent animate-scan z-20" />

					{[...Array(12)].map((_, i) => (
						<div
							key={i}
							className="group/item relative aspect-square bg-[#050505] overflow-hidden transition-all duration-500 hover:z-10 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(33,95,150,0.3)] border border-transparent hover:border-[#215F96]/50"
						>
							{/* Technical Overlay */}
							<div className="absolute inset-0 bg-[#215F96]/0 group-hover/item:bg-[#050505]/80 transition-all duration-300 opacity-0 group-hover/item:opacity-100 flex flex-col items-center justify-center gap-3 p-4">
								<Maximize2 size={14} className="text-[#215F96]" />
								<span className="text-[7px] font-mono text-[#215F96] tracking-[0.3em]">ANALYZING...</span>
							</div>

							<div className="absolute bottom-1.5 left-1.5 text-[6px] font-mono text-[#151515] group-hover/item:text-[#215F96]">NODE_0{i + 1}</div>
						</div>
					))}
				</div>

				{/* CONTROLS AREA */}
				<div className="p-4 border-t border-[#1A1A1A] flex justify-between items-center bg-[#0D0D0D]">
					<div className="flex gap-2">
						<button
							onClick={() => setActiveTemplate("classic")}
							className={`px-2 py-1 text-[7px] border transition-colors ${activeTemplate === "classic" ? "border-[#215F96] text-[#215F96]" : "border-[#1A1A1A] text-[#404040]"}`}
						>
							CLASSIC
						</button>
						<button
							onClick={() => setActiveTemplate("puzzle")}
							className={`px-2 py-1 text-[7px] border transition-colors ${activeTemplate === "puzzle" ? "border-[#215F96] text-[#215F96]" : "border-[#1A1A1A] text-[#404040]"}`}
						>
							PUZZLE
						</button>
					</div>
					<div className="flex gap-3 text-[#404040]">
						<Share2 size={12} className="hover:text-[#215F96] cursor-pointer" />
						<Info size={12} className="hover:text-[#215F96] cursor-pointer" />
					</div>
				</div>
			</div>
		</div>
	);
}
