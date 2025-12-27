"use client";

import { Box, Layers, Settings, User, LayoutGrid, Zap } from "lucide-react";

export default function Sidebar() {
	const menuItems = [
		{ icon: LayoutGrid, label: "Feed" },
		{ icon: User, label: "Profile" },
		{ icon: Layers, label: "Templates" },
		{ icon: Zap, label: "Aura" },
	];

	return (
		<aside className="w-16 h-full border-r border-[#1A1A1A] bg-[#050505] flex flex-col items-center py-8 justify-between z-50">
			<div className="flex flex-col items-center gap-10">
				<div className="w-10 h-10 bg-[#215F96] flex items-center justify-center rounded-sm">
					<Box size={20} className="text-white" />
				</div>

				<nav className="flex flex-col gap-8">
					{menuItems.map((item) => (
						<button key={item.label} className="group relative">
							<item.icon size={20} className="text-[#404040] hover:text-[#215F96] transition-colors" />
							{/* Tooltip Monolith */}
							<span className="absolute left-14 scale-0 group-hover:scale-100 transition-all bg-[#0D0D0D] border border-[#1A1A1A] text-[8px] text-[#808080] px-2 py-1 uppercase tracking-widest z-50">
								{item.label}
							</span>
						</button>
					))}
				</nav>
			</div>

			<button className="p-4 border-t border-[#1A1A1A] w-full flex justify-center hover:bg-[#1A1A1A] transition-colors">
				<Settings size={20} className="text-[#404040]" />
			</button>
		</aside>
	);
}
