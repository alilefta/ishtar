"use client";

import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { Type, Hash, Link as LinkIcon, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function IdentityForge() {
	const project = useLaboratoryStore((state) => state.project);
	const setBio = useLaboratoryStore((state) => state.setBio);

	return (
		<div className="space-y-12">
			<header className="space-y-2">
				<h2 className="text-4xl font-display font-black text-[#F5F5F5] italic tracking-tighter uppercase">Identity Forge</h2>
				<p className="text-[#404040] text-xs font-mono uppercase tracking-widest">Reconstructing Brand Narrative</p>
			</header>

			<div className="space-y-8">
				{/* Username Field */}
				<div className="group space-y-3">
					<label className="text-[10px] text-[#215F96] font-mono uppercase tracking-widest">Core_handle</label>
					<input
						type="text"
						defaultValue={project.name}
						className="w-full bg-[#0D0D0D] border border-[#1A1A1A] p-4 text-xl font-display text-[#F5F5F5] outline-none focus:border-[#215F96] transition-colors"
					/>
				</div>

				{/* Bio Synthesizer */}
				<div className="space-y-3">
					<label className="text-[10px] text-[#215F96] font-mono uppercase tracking-widest flex justify-between">
						<span>Bio_manifesto</span>
						<span className="text-[#404040]">{project.bio.length} / 150</span>
					</label>
					<textarea
						value={project.bio}
						onChange={(e) => setBio(e.target.value)}
						className="w-full h-40 bg-[#0D0D0D] border border-[#1A1A1A] p-4 text-lg font-medium text-[#F5F5F5]/80 outline-none focus:border-[#215F96] resize-none"
					/>
				</div>

				{/* Action Nodes */}
				<div className="grid grid-cols-2 gap-4 pt-4">
					<button className="flex items-center gap-3 p-4 border border-[#1A1A1A] hover:border-[#215F96] transition-all group">
						<Sparkles size={14} className="text-[#404040] group-hover:text-[#215F96]" />
						<span className="text-[9px] font-bold text-[#F5F5F5] uppercase tracking-widest">AI Rewrite</span>
					</button>
					<button className="flex items-center gap-3 p-4 border border-[#1A1A1A] hover:border-[#215F96] transition-all group">
						<Hash size={14} className="text-[#404040] group-hover:text-[#215F96]" />
						<span className="text-[9px] font-bold text-[#F5F5F5] uppercase tracking-widest">Tag Generator</span>
					</button>
				</div>
			</div>
		</div>
	);
}
