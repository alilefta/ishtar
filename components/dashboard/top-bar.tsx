"use client";

import { ChevronRight, Search, Bell, CircleDot, History, Database } from "lucide-react";

export default function TopBar() {
	return (
		<header className="h-14 w-full border-b border-[#1A1A1A] bg-[#050505] flex items-center justify-between px-6 z-40">
			{/* BREADCRUMBS: Project Navigation */}
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-2 text-[10px] font-mono text-[#404040] uppercase tracking-widest">
					<Database size={12} className="text-[#215F96]" />
					<span>Projects</span>
					<ChevronRight size={10} />
					<span className="text-[#F5F5F5] font-bold">Babylon_Fall_25</span>
				</div>

				{/* Status Chip */}
				<div className="flex items-center gap-2 px-2 py-0.5 bg-[#0D0D0D] border border-[#1A1A1A] rounded-sm">
					<CircleDot size={8} className="text-[#215F96] animate-pulse" />
					<span className="text-[8px] font-mono text-[#808080]">SYNC_ACTIVE</span>
				</div>
			</div>

			{/* SEARCH & SYSTEM TOOLS */}
			<div className="flex items-center gap-8">
				<div className="relative group hidden md:block">
					<Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#404040] group-focus-within:text-[#215F96] transition-colors" />
					<input
						type="text"
						placeholder="SEARCH_SYSTEM..."
						className="bg-[#0D0D0D] border border-[#1A1A1A] pl-10 pr-4 py-1.5 text-[10px] font-mono text-[#F5F5F5] placeholder-[#202020] outline-none focus:border-[#215F96] transition-all w-64"
					/>
				</div>

				<div className="flex items-center gap-6 border-l border-[#1A1A1A] pl-8">
					<button className="text-[#404040] hover:text-[#F5F5F5] transition-colors relative">
						<History size={16} />
					</button>
					<button className="text-[#404040] hover:text-[#F5F5F5] transition-colors relative">
						<Bell size={16} />
						<span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#215F96] rounded-full shadow-[0_0_5px_#215F96]" />
					</button>

					{/* User Avatar Monolith */}
					<div className="flex items-center gap-3 pl-4 border-l border-[#1A1A1A]">
						<div className="text-right hidden sm:block">
							<p className="text-[9px] font-bold text-[#F5F5F5] tracking-widest uppercase">Ali_Babylon</p>
							<p className="text-[7px] font-mono text-[#404040] uppercase">Admin_Root</p>
						</div>
						<div className="w-8 h-8 bg-gradient-to-br from-[#1A1A1A] to-[#050505] border border-[#215F96] flex items-center justify-center italic font-black text-[#215F96] text-xs">A</div>
					</div>
				</div>
			</div>
		</header>
	);
}
