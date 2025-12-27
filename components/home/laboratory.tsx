import { Beaker, Terminal, Activity, ShieldCheck } from "lucide-react";
import GridTestingTool from "@/components/home/grid-testing-tool";
import AuraMetrics from "@/components/home/aura-metrics";

export default function Laboratory() {
	return (
		<section className="relative min-h-screen w-full py-32 bg-[#050505] overflow-hidden">
			{/* ATMOSPHERIC NOISE OVERLAY */}
			<div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50" />

			<div className="container mx-auto px-6 relative z-10">
				{/* HEADER AREA: Increased Density */}
				<div className="flex flex-col md:flex-row justify-between items-start mb-20">
					<div className="space-y-4">
						<div className="flex items-center gap-4 text-[#215F96]">
							<div className="h-[1px] w-12 bg-[#215F96]" />
							<span className="text-[10px] tracking-[0.6em] uppercase font-mono">Subsystem_Active</span>
						</div>
						<h2 className="font-display text-7xl md:text-9xl font-bold text-[#F5F5F5] uppercase tracking-tighter leading-none italic">
							Lab<span className="text-[#215F96]">.02</span>
						</h2>
					</div>

					<div className="mt-8 md:mt-0 text-right font-mono text-[9px] text-[#404040] space-y-1 uppercase tracking-widest leading-relaxed">
						<p>Auth_Token: 0xBABYLON_99</p>
						<p>Protocol: Ishtar_Gate_Secure</p>
						<p>Sync_Status: 100%_Encrypted</p>
					</div>
				</div>

				{/* THE MONOLITHIC WORKBENCH */}
				<div className="relative grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[#1A1A1A] border border-[#1A1A1A]">
					{/* SIDEBAR: System Status (New) */}
					<div className="lg:col-span-1 bg-[#050505] py-12 flex lg:flex-col items-center justify-between border-r border-[#1A1A1A]">
						<div className="space-y-12 flex flex-col items-center">
							<Beaker size={18} className="text-[#215F96] animate-pulse" />
							<Terminal size={18} className="text-[#404040] hover:text-[#215F96] transition-colors cursor-pointer" />
							<Activity size={18} className="text-[#404040] hover:text-[#215F96] transition-colors cursor-pointer" />
						</div>
						<div className="lg:rotate-180 font-mono text-[9px] text-[#404040] [writing-mode:vertical-lr] tracking-[0.5em] uppercase py-8">Hardware_Accelerated</div>
					</div>

					{/* MAIN TESTER (Visual Center) */}
					<div className="lg:col-span-7 bg-[#080808] p-16 flex justify-center relative group">
						{/* Technical Corner Accents */}
						<div className="absolute top-4 left-4 text-[8px] font-mono text-[#202020]">PREVIEW_01 // GRID_TEST</div>
						<div className="absolute top-4 right-4 text-[8px] font-mono text-[#202020]">RENDER_MODE: HIGH_FIDELITY</div>

						<GridTestingTool />
					</div>

					{/* RIGHT DATA PANEL */}
					<div className="lg:col-span-4 bg-[#050505] p-12 space-y-16 relative overflow-hidden">
						{/* Faint Grid Background in Panel */}
						<div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
						<AuraMetrics />
					</div>
				</div>

				{/* BOTTOM METADATA LOG (Fixes the "Empty" feeling below the grid) */}
				<div className="mt-1 flex justify-between items-center py-4 px-6 bg-[#0D0D0D] border border-[#1A1A1A] text-[9px] font-mono text-[#404040] uppercase tracking-[0.2em]">
					<div className="flex gap-10">
						<span className="flex items-center gap-2">
							<div className="w-1.5 h-1.5 bg-[#215F96]" /> Live_Diagnostics: Stable
						</span>
						<span className="hidden sm:inline">Memory_Usage: 42.1MB</span>
						<span className="hidden sm:inline">Buffer_Rate: 0.002ms</span>
					</div>
					<div className="flex items-center gap-2 text-[#215F96]">
						<ShieldCheck size={12} /> Ishtar_Verified
					</div>
				</div>
			</div>
		</section>
	);
}
