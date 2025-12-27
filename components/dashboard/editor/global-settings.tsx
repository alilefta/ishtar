"use client";

import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { Shield, Palette, Type, BarChart3, Download, Zap, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function GlobalSettings() {
	// Pattern: Strict Selectors for Performance
	const primaryColor = useLaboratoryStore((state) => state.project.primaryColor);
	const setPrimaryColor = useLaboratoryStore((state) => state.setPrimaryColor);
	const stats = useLaboratoryStore((state) => state.project.stats);

	return (
		<div className="space-y-12">
			<header className="space-y-2">
				<h2 className="text-4xl font-display font-black text-[#F5F5F5] italic tracking-tighter uppercase">The Blueprint</h2>
				<p className="text-[#404040] text-xs font-mono uppercase tracking-widest">Global Project Synthesis</p>
			</header>

			{/* 1. AURA DIAGNOSTICS: Performance Visualization */}
			<div className="space-y-6">
				<div className="flex items-center gap-3 text-[#215F96] text-[10px] font-mono tracking-[0.4em] uppercase">
					<BarChart3 size={14} /> Aura_Diagnostics
				</div>

				<div className="grid grid-cols-2 gap-[1px] bg-[#1A1A1A] border border-[#1A1A1A]">
					<div className="bg-[#0D0D0D] p-6 space-y-4">
						<span className="text-[8px] text-[#404040] uppercase tracking-widest">Harmony_Index</span>
						<div className="flex items-baseline gap-2">
							<span className="text-4xl font-display font-bold text-[#F5F5F5] italic">{stats.harmonyScore}</span>
							<span className="text-[10px] text-[#215F96] font-mono">/100</span>
						</div>
					</div>
					<div className="bg-[#0D0D0D] p-6 space-y-4">
						<span className="text-[8px] text-[#404040] uppercase tracking-widest">Visual_Tension</span>
						<div className="flex items-baseline gap-2">
							<span className="text-4xl font-display font-bold text-[#F5F5F5] italic">{stats.contrastRatio}</span>
						</div>
					</div>
				</div>
			</div>

			{/* 2. CHROMATIC ENGINE: Color Systems */}
			<div className="space-y-6">
				<div className="flex items-center gap-3 text-[#215F96] text-[10px] font-mono tracking-[0.4em] uppercase">
					<Palette size={14} /> Chromatic_Engine
				</div>

				<div className="space-y-8 p-8 border border-[#1A1A1A] bg-[#0D0D0D]">
					<div className="space-y-4">
						<label className="text-[9px] text-[#404040] uppercase tracking-widest">Primary_Resonance</label>
						<div className="flex flex-wrap gap-4">
							{["#215F96", "#D4AF37", "#FF4D00", "#000000", "#FFFFFF"].map((color) => (
								<button
									key={color}
									onClick={() => setPrimaryColor(color)}
									className={cn(
										"w-10 h-10 transition-all border-2",
										primaryColor === color ? "border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.2)]" : "border-transparent"
									)}
									style={{ backgroundColor: color }}
								/>
							))}
							<div className="w-10 h-10 bg-[#050505] border border-[#1A1A1A] flex items-center justify-center cursor-pointer">
								<span className="text-[8px] text-[#215F96]">+</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* 3. TYPOGRAPHY STACK: Font Selection */}
			<div className="space-y-6">
				<div className="flex items-center gap-3 text-[#215F96] text-[10px] font-mono tracking-[0.4em] uppercase">
					<Type size={14} /> Typography_Stack
				</div>

				<div className="grid grid-cols-1 gap-4">
					{[
						{ name: "Founders_Grotesk", type: "Display", active: true },
						{ name: "Inter_Modern", type: "UI_Label", active: false },
						{ name: "Major_Mono", type: "Diagnostic", active: false },
					].map((font) => (
						<div
							key={font.name}
							className={cn(
								"p-4 border flex items-center justify-between group cursor-pointer transition-all",
								font.active ? "border-[#215F96] bg-[#215F96]/5" : "border-[#1A1A1A] hover:border-[#F5F5F5]/10"
							)}
						>
							<div className="space-y-1">
								<p className={cn("text-sm uppercase tracking-widest", font.active ? "text-[#F5F5F5]" : "text-[#404040]")}>{font.name}</p>
								<p className="text-[8px] font-mono text-[#215F96]">{font.type}</p>
							</div>
							<Shield size={12} className={font.active ? "text-[#215F96]" : "text-[#1A1A1A]"} />
						</div>
					))}
				</div>
			</div>

			{/* 4. THE EXPORT TERMINAL */}
			<div className="pt-10 space-y-6 border-t border-[#1A1A1A]">
				<div className="p-8 bg-[#215F96] text-white space-y-6 group cursor-pointer overflow-hidden relative active:scale-[0.98] transition-transform">
					<div className="absolute top-0 right-0 p-2 opacity-20">
						<Globe2 size={80} className="rotate-12 translate-x-10 -translate-y-10" />
					</div>

					<div className="relative z-10 flex justify-between items-start">
						<div className="space-y-2">
							<h3 className="text-xl font-display font-bold italic uppercase tracking-tighter">Finalize_Blueprint</h3>
							<p className="text-[9px] font-mono uppercase tracking-widest opacity-80">Sync to Cloud & Export Assets</p>
						</div>
						<Download size={24} />
					</div>

					<div className="relative z-10 flex gap-4 pt-4 border-t border-white/20">
						<div className="flex items-center gap-2 text-[8px] font-mono font-bold uppercase tracking-widest">
							<Zap size={10} /> Fast_Render: Active
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
