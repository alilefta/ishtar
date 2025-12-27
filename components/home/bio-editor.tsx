"use client";

import React, { useState } from "react";
import { Wand2, Type, Hash, Globe } from "lucide-react";

export default function BioEditor() {
	const [text, setText] = useState("Architecting digital monuments. Built in Babylon.");

	return (
		<div className="relative z-10 space-y-10">
			<div className="flex justify-between items-end border-b border-[#1A1A1A] pb-6">
				<h3 className="text-[#F5F5F5] text-xs font-mono uppercase tracking-[0.4em]">Bio_Synthesizer_v1</h3>
				<span className="text-[9px] text-[#215F96] font-mono">{text.length}/150 CHARS</span>
			</div>

			{/* TERMINAL-STYLE TEXTAREA */}
			<div className="relative group">
				<div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-[#215F96] opacity-0 group-hover:opacity-100 transition-opacity" />
				<textarea
					value={text}
					onChange={(e) => setText(e.target.value)}
					className="w-full bg-transparent border-none text-2xl font-display text-[#F5F5F5] focus:ring-0 resize-none h-48 placeholder-[#202020]"
					placeholder="ENTER BRAND MANIFESTO..."
				/>
			</div>

			{/* NODE MODIFIERS: Architectural UI */}
			<div className="grid grid-cols-2 gap-4">
				{[
					{ label: "TONE: BRUTALIST", icon: Type, active: true },
					{ label: "TONE: MINIMAL", icon: Globe, active: false },
					{ label: "ADD HASH-NODES", icon: Hash, active: false },
					{ label: "AI RE-SYNTH", icon: Wand2, active: false, special: true },
				].map((node) => (
					<button
						key={node.label}
						className={`flex items-center gap-4 p-4 border transition-all duration-500 ${
							node.special ? "bg-[#215F96]/10 border-[#215F96] text-[#215F96]" : "border-[#1A1A1A] text-[#404040] hover:border-[#F5F5F5]/20"
						}`}
					>
						<node.icon size={14} />
						<span className="text-[9px] uppercase tracking-widest font-bold">{node.label}</span>
					</button>
				))}
			</div>
		</div>
	);
}
