"use client";
import { motion } from "motion/react";
import { Grid, Bookmark, UserSquare2 } from "lucide-react";
import { useLaboratoryStore } from "@/store/use-laboratory-store";
import ProfileInfo from "./profile-info";
import { cn } from "@/lib/utils";

export default function PhoneMonolith() {
	const project = useLaboratoryStore((state) => state.project);
	const activeSlotId = useLaboratoryStore((state) => state.activeSlotId);
	const setActiveSlot = useLaboratoryStore((state) => state.setActiveSlot);
	const previewTheme = useLaboratoryStore((state) => state.previewTheme);
	const setSelection = useLaboratoryStore((state) => state.setSelection);
	const activeId = useLaboratoryStore((state) => state.selection.id);
	const isDark = previewTheme === "dark";

	// Semantic Tokens
	const colors = {
		bg: isDark ? "bg-black" : "bg-white",
		border: isDark ? "border-white/10" : "border-black/10",
		gridGap: isDark ? "bg-white/10" : "bg-black/10",
		iconActive: isDark ? "text-white" : "text-black",
		iconInactive: isDark ? "text-white/40" : "text-black/30",
	};

	return (
		<div
			className={`w-[380px] min-h-[780px] shadow-[0_0_80px_rgba(0,0,0,0.8)] border-[10px] border-[#0D0D0D] rounded-[40px] overflow-hidden flex flex-col ${colors.bg} transition-colors duration-500`}
		>
			{/* Mock OS Header */}
			<div className={`h-10 flex justify-between items-center px-8 pt-4 opacity-40 text-[10px] font-mono ${isDark ? "text-white" : "text-black"}`}>
				<span>9:41</span>
				<div className="flex gap-1">
					<span>LTE</span>
					<span>100%</span>
				</div>
			</div>

			{/* Main Profile Content */}
			<div onClick={() => setSelection("IDENTITY", "brand_header")} className="cursor-pointer hover:bg-[#215F96]/5 transition-colors rounded-lg">
				<ProfileInfo />
			</div>

			{/* Tabs */}
			<div className={`flex justify-around border-t ${colors.border} py-4 ${colors.iconInactive}`}>
				<Grid size={20} className={colors.iconActive} />
				<UserSquare2 size={20} />
				<Bookmark size={20} />
			</div>

			{/* THE GRID: FIXED LIGHT MODE VISIBILITY */}
			<div className={`grid grid-cols-3 gap-[1px] ${colors.gridGap}`}>
				{project.gridItems.map((item) => (
					<div
						key={item.id}
						onClick={(e) => {
							setActiveSlot(item.id);
							e.stopPropagation(); // Prevent parent trigger
							setSelection("GRID_ITEM", item.id);
						}}
						className={cn("aspect-square relative cursor-pointer overflow-hidden transition-all", colors.bg, activeSlotId === item.id && "z-20 scale-[0.98]")}
					>
						{item.imageUrl ? (
							<img src={item.imageUrl} className="w-full h-full object-cover" alt="Preview" />
						) : (
							<div className={cn("absolute inset-0 flex items-center justify-center opacity-10 text-[8px] font-mono", isDark ? "text-white" : "text-black")}>{item.placeholderLabel}</div>
						)}

						{activeSlotId === item.id && <motion.div layoutId="active-nav" className="absolute inset-0 z-10 border-2 border-[#215F96] bg-[#215F96]/10" />}
					</div>
				))}
			</div>
		</div>
	);
}
