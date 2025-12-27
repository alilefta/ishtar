"use client";

import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { motion, AnimatePresence } from "motion/react";
import IdentityForge from "@/components/dashboard/editor/identity-forge";
import AssetManager from "@/components/dashboard/editor/asset-manager";
import GlobalSettings from "@/components/dashboard/editor/global-settings";

export default function EditorPanel() {
	const selectionType = useLaboratoryStore((state) => state.selection.type);

	return (
		<div className="flex flex-col h-full bg-[#050505]">
			{/* HEADER: Context Indicator */}
			<div className="h-14 border-b border-[#1A1A1A] flex items-center justify-between px-8 bg-[#080808]">
				<div className="flex items-center gap-3">
					<div className="w-2 h-2 rounded-full bg-[#215F96] animate-pulse" />
					<span className="text-[10px] font-mono text-[#F5F5F5] uppercase tracking-[0.3em]">Mode: {selectionType}</span>
				</div>
				<div className="text-[9px] font-mono text-[#404040]">ISHTAR_FORGE_V1.0</div>
			</div>

			{/* DYNAMIC CONTENT AREA */}
			<div className="flex-1 overflow-y-auto custom-scrollbar">
				<AnimatePresence mode="wait">
					<motion.div
						key={selectionType}
						initial={{ opacity: 0, x: 10 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -10 }}
						transition={{ duration: 0.3, ease: "circOut" }}
						className="p-10"
					>
						{selectionType === "IDENTITY" && <IdentityForge />}
						{selectionType === "GRID_ITEM" && <AssetManager />}
						{selectionType === "GLOBAL" && <GlobalSettings />}
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
}
