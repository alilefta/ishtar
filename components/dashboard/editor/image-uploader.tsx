"use client";

import { useState } from "react";
import { Upload, X, Grid3X3, Image as ImageIcon } from "lucide-react";
import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { cn } from "@/lib/utils";

export default function ImageUploader() {
	const { activeSlotId, updateGridItem } = useLaboratoryStore();
	const [dragActive, setDragActive] = useState(false);

	const handleFile = (file: File) => {
		if (!activeSlotId) return;

		// In a real SaaS, we would upload to Uploadthing/Supabase here
		const fakeUrl = URL.createObjectURL(file);

		updateGridItem(activeSlotId, {
			type: "post",
			imageUrl: fakeUrl,
		});
	};

	return (
		<div className="p-8 border border-[#1A1A1A] bg-[#0D0D0D] space-y-6">
			<div className="flex justify-between items-center">
				<h3 className="text-[10px] font-mono text-[#404040] uppercase tracking-widest flex items-center gap-2">
					<Upload size={12} /> Asset_Manager
				</h3>
				{activeSlotId ? (
					<span className="text-[9px] text-[#215F96] font-mono">TARGETING: {activeSlotId}</span>
				) : (
					<span className="text-[9px] text-red-900/50 font-mono italic">NO SLOT SELECTED</span>
				)}
			</div>

			<div
				onDragOver={(e) => {
					e.preventDefault();
					setDragActive(true);
				}}
				onDragLeave={() => setDragActive(false)}
				onDrop={(e) => {
					e.preventDefault();
					setDragActive(false);
					if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
				}}
				className={cn(
					"relative h-48 border-2 border-dashed flex flex-col items-center justify-center transition-all duration-500",
					!activeSlotId ? "opacity-20 cursor-not-allowed border-[#1A1A1A]" : dragActive ? "border-[#215F96] bg-[#215F96]/5" : "border-[#1A1A1A] hover:border-[#215F96]/30"
				)}
			>
				<ImageIcon size={32} className={cn("mb-4", activeSlotId ? "text-[#215F96]" : "text-[#1A1A1A]")} />
				<p className="text-[10px] text-[#404040] font-mono text-center px-6">{activeSlotId ? "DROP IMAGE OR CLICK TO BIND TO NODE" : "SELECT A SLOT IN THE GATEWAY TO ACTIVATE"}</p>

				{activeSlotId && <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />}
			</div>

			{/* PUZZLE MODE TOGGLE (The Upsell) */}
			<div className="grid grid-cols-2 gap-4">
				<button className="flex items-center justify-center gap-3 p-4 border border-[#1A1A1A] bg-[#050505] opacity-50 cursor-not-allowed group">
					<Grid3X3 size={14} className="text-[#404040]" />
					<span className="text-[8px] font-bold text-[#404040] uppercase tracking-widest">Puzzle Mode (PRO)</span>
				</button>
				<button className="flex items-center justify-center gap-3 p-4 border border-[#215F96]/20 bg-[#215F96]/5 text-[#215F96]">
					<ImageIcon size={14} />
					<span className="text-[8px] font-bold uppercase tracking-widest">Single Post</span>
				</button>
			</div>
		</div>
	);
}
