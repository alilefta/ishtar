import { UserCircle, Fingerprint, Cpu, Share2 } from "lucide-react";
import BioEditor from "@/components/home/bio-editor";
import AuraScanner from "@/components/home/aura-scanner";

export default function ProfileStudio() {
	return (
		<section className="relative min-h-screen w-full py-32 bg-[#050505] border-t border-[#1A1A1A]">
			{/* ATMOSPHERIC GRADIENT BLOSSOM */}
			<div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#215F96] opacity-[0.05] blur-[180px] rounded-full pointer-events-none" />

			<div className="container mx-auto px-6 relative z-10">
				{/* HEADER: High-Density Technical Labeling */}
				<div className="flex flex-col mb-24">
					<div className="flex items-center gap-6 mb-6">
						<Fingerprint size={20} className="text-[#215F96]" />
						<div className="h-[1px] flex-1 bg-gradient-to-r from-[#1A1A1A] to-transparent" />
						<span className="text-[10px] font-mono text-[#404040] uppercase tracking-[0.5em]">Module_03 // Identity_Forge</span>
					</div>

					<h2 className="font-display text-7xl md:text-9xl font-bold text-[#F5F5F5] uppercase tracking-tighter italic leading-[0.8]">
						Pro<span className="text-[#215F96]">file</span>
						<br />
						Studio.
					</h2>
				</div>

				{/* WORKBENCH: 3-Way Split for Visual Density */}
				<div className="grid grid-cols-1 xl:grid-cols-12 gap-1px bg-[#1A1A1A] border border-[#1A1A1A]">
					{/* LEFT: The Scanner (Visual Focus) */}
					<div className="xl:col-span-4 bg-[#050505] p-12 flex flex-col justify-between relative">
						<AuraScanner />

						{/* Technical Sub-metadata */}
						<div className="mt-12 pt-8 border-t border-[#1A1A1A] space-y-4">
							<div className="flex justify-between items-center text-[9px] font-mono text-[#404040] uppercase tracking-widest">
								<span>Resonance_Check</span>
								<span className="text-[#215F96]">Success</span>
							</div>
							<div className="h-1 w-full bg-[#0D0D0D]">
								<div className="h-full bg-[#215F96] w-[82%] shadow-[0_0_8px_#215F96]" />
							</div>
						</div>
					</div>

					{/* MIDDLE: The Bio Synthesizer (The Main Tool) */}
					<div className="xl:col-span-5 bg-[#080808] p-12 relative overflow-hidden">
						{/* Faint Background Watermark */}
						<div className="absolute top-10 right-10 text-[6rem] font-black text-[#101010] select-none uppercase -rotate-12">Forge</div>
						<BioEditor />
					</div>

					{/* RIGHT: Export & Global Settings */}
					<div className="xl:col-span-3 bg-[#050505] p-12 flex flex-col gap-12 border-l border-[#1A1A1A]">
						<div className="space-y-6">
							<h4 className="text-[10px] text-[#808080] uppercase tracking-[0.4em] mb-8">Export_Protocols</h4>
							{[
								{ label: "Sync to Mobile", icon: Cpu },
								{ label: "Cloud Snapshot", icon: Share2 },
								{ label: "Identity Lock", icon: UserCircle },
							].map((item) => (
								<button
									key={item.label}
									className="w-full group p-4 border border-[#1A1A1A] bg-[#0D0D0D] flex items-center justify-between hover:border-[#215F96] transition-all duration-500"
								>
									<span className="text-[10px] text-[#404040] group-hover:text-[#F5F5F5] transition-colors uppercase tracking-widest">{item.label}</span>
									<item.icon size={14} className="text-[#202020] group-hover:text-[#215F96] transition-colors" />
								</button>
							))}
						</div>

						{/* The "Identity Hash" (Filler Data for Density) */}
						<div className="mt-auto p-6 bg-[#030303] border border-[#1A1A1A] font-mono text-[8px] text-[#202020] leading-relaxed break-all uppercase">
							ID_HASH: f829_x092_ishtar_gate_babylon_sync_enabled_aes_256_secured_v1.0.4
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
