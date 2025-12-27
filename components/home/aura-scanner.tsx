"use client";

import { Scan, ShieldCheck, Target } from "lucide-react";

export default function AuraScanner() {
	return (
		<div className="space-y-12">
			<div className="relative group">
				{/* THE PROFILE FRAME */}
				<div className="w-48 h-48 border-2 border-[#1A1A1A] relative mx-auto p-2">
					<div className="w-full h-full bg-[#0D0D0D] relative flex items-center justify-center overflow-hidden">
						{/* THE SCANNING LINE */}
						<div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#215F96]/40 to-transparent h-20 w-full animate-scan z-20 pointer-events-none" />

						{/* THE CORE (The "Aura") */}
						<div className="w-24 h-24 rounded-full bg-[#050505] border border-[#215F96] flex items-center justify-center shadow-[0_0_40px_rgba(33,95,150,0.2)]">
							<Target size={24} className="text-[#215F96] animate-pulse" />
						</div>

						{/* CORNER BRACKETS */}
						<div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#215F96]" />
						<div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#215F96]" />
					</div>
				</div>

				{/* STATUS DATA CHIPS */}
				<div className="absolute -right-4 top-10 flex flex-col gap-2">
					<div className="px-2 py-1 bg-[#215F96] text-white text-[7px] font-mono uppercase tracking-widest">Aesthetic_Match: 98%</div>
					<div className="px-2 py-1 bg-[#1A1A1A] text-[#808080] text-[7px] font-mono uppercase tracking-widest">Color: Obsidian</div>
				</div>
			</div>

			<div className="space-y-6">
				<h3 className="text-[#F5F5F5] text-xs font-mono uppercase tracking-[0.4em] flex items-center gap-3">
					<Scan size={14} className="text-[#215F96]" />
					Aura_Diagnostics
				</h3>
				<p className="text-[#404040] text-xs leading-relaxed font-mono italic">
					{"> Analyzing focal weight..."}
					<br />
					{"> Lapis saturation level: High"}
					<br />
					{"> Contrast ratio: Architectural"}
				</p>
			</div>
		</div>
	);
}
