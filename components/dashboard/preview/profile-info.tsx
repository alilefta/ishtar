"use client";

import { useLaboratoryStore } from "@/store/use-laboratory-store";
import { Plus, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfileInfo() {
	// Pattern: Specific Selectors
	const project = useLaboratoryStore((state) => state.project);
	const isDark = useLaboratoryStore((state) => state.previewTheme === "dark");
	const { posts, followers, following } = useLaboratoryStore((state) => state.project.stats);

	const statsDisplay = [
		{ label: "Posts", value: posts },
		{ label: "Followers", value: followers },
		{ label: "Following", value: following },
	];

	return (
		<div className="p-5 space-y-6">
			{/* Username Header */}
			<div className="flex justify-between items-center">
				<span className={cn("font-bold text-lg tracking-tight", isDark ? "text-white" : "text-black")}>{project.username}</span>
				<div className={cn("flex gap-4", isDark ? "text-white" : "text-black")}>
					<Plus size={22} strokeWidth={2.5} />
					<Settings2 size={22} strokeWidth={2.5} />
				</div>
			</div>

			{/* Stats Row: Pure Simulation */}
			<div className="flex items-center justify-between">
				<div className="w-20 h-20 rounded-full bg-linear-to-tr from-[#215F96] to-[#D4AF37] p-[2px]">
					<div className={cn("w-full h-full rounded-full border-2 overflow-hidden", isDark ? "bg-black border-black" : "bg-white border-white")}>
						{project.avatar ? <img src={project.avatar} alt="Avatar" className="w-full h-full object-cover grayscale" /> : <div className="w-full h-full bg-zinc-800" />}
					</div>
				</div>

				<div className={cn("flex gap-8 text-center px-2", isDark ? "text-white" : "text-black")}>
					{statsDisplay.map((stat) => (
						<div key={stat.label}>
							<p className="font-bold text-base leading-none mb-1">{stat.value}</p>
							<p className="text-[11px] opacity-60 font-medium">{stat.label}</p>
						</div>
					))}
				</div>
			</div>

			{/* Bio Section */}
			<div className="text-[14px] leading-[1.4]">
				<p className={cn("font-bold mb-0.5", isDark ? "text-white" : "text-black")}>{project.displayName}</p>
				<p className={cn("whitespace-pre-line opacity-90", isDark ? "text-white" : "text-black")}>{project.bio}</p>
				<p className="text-blue-500 mt-1 font-medium hover:underline cursor-pointer">🔗 {project.link}</p>
			</div>

			{/* Action Buttons */}
			<div className="grid grid-cols-2 gap-2">
				<button className={cn("py-2 rounded-lg text-xs font-bold transition-colors", isDark ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/5 text-black hover:bg-black/10")}>
					Edit Profile
				</button>
				<button className={cn("py-2 rounded-lg text-xs font-bold transition-colors", isDark ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/5 text-black hover:bg-black/10")}>
					Share Profile
				</button>
			</div>
		</div>
	);
}
