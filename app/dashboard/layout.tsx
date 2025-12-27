import Sidebar from "@/components/dashboard/sidebar";
import TopBar from "@/components/dashboard/top-bar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex h-screen w-full bg-[#050505] overflow-hidden text-[#F5F5F5] font-sans">
			{/* SIDEBAR - THE PILLAR */}
			<Sidebar />

			<div className="flex flex-col flex-1 overflow-hidden">
				{/* TOPBAR - THE STATUS LAYER */}
				<TopBar />

				{/* MAIN WORKSPACE - THE LAB */}
				<main className="flex-1 flex overflow-hidden bg-[#1A1A1A] gap-[1px]">{children}</main>
			</div>
		</div>
	);
}
