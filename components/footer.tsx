import { ArrowUp, Instagram, Twitter, Github, Globe2 } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-[#050505] border-t border-[#1A1A1A] relative z-10 pt-24">
			<div className="container mx-auto px-6 pb-12">
				<div className="grid grid-cols-1 md:grid-cols-12 gap-1px bg-[#1A1A1A] border border-[#1A1A1A]">
					{/* BRAND COLUMN */}
					<div className="md:col-span-5 bg-[#050505] p-12 space-y-10">
						<h3 className="font-display text-5xl font-black text-[#F5F5F5] italic tracking-tighter uppercase">
							Ish<span className="text-[#215F96]">tar</span>.
						</h3>
						<p className="text-[#404040] text-sm max-w-xs leading-relaxed font-mono uppercase tracking-tighter">
							The premier UI/UX laboratory for modern creators. Built to unearth the hidden aesthetics of the digital age.
						</p>
						<div className="flex gap-6 text-[#202020]">
							<Instagram className="hover:text-[#215F96] cursor-pointer transition-colors" size={18} />
							<Twitter className="hover:text-[#215F96] cursor-pointer transition-colors" size={18} />
							<Github className="hover:text-[#215F96] cursor-pointer transition-colors" size={18} />
						</div>
					</div>

					{/* SITE MAP INDEX */}
					<div className="md:col-span-4 bg-[#050505] p-12 grid grid-cols-2 gap-8">
						<div className="space-y-6">
							<h4 className="text-[10px] text-[#215F96] uppercase tracking-[0.4em] font-bold">Systems</h4>
							<ul className="text-[10px] text-[#404040] space-y-4 uppercase tracking-widest font-mono">
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">Laboratory</li>
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">Studio</li>
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">Aura_Metrics</li>
							</ul>
						</div>
						<div className="space-y-6">
							<h4 className="text-[10px] text-[#215F96] uppercase tracking-[0.4em] font-bold">Metadata</h4>
							<ul className="text-[10px] text-[#404040] space-y-4 uppercase tracking-widest font-mono">
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">API_Docs</li>
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">Changelog</li>
								<li className="hover:text-[#F5F5F5] cursor-pointer transition-colors">Security</li>
							</ul>
						</div>
					</div>

					{/* GLOBAL DATA COLUMN */}
					<div className="md:col-span-3 bg-[#080808] p-12 flex flex-col justify-between border-l border-[#1A1A1A]">
						<div className="space-y-8">
							<div className="flex items-center gap-3">
								<Globe2 size={14} className="text-[#215F96]" />
								<span className="text-[10px] text-[#808080] uppercase tracking-[0.3em]">Hilla, Babylon // IQ</span>
							</div>
							<div className="space-y-1">
								<p className="text-[9px] text-[#404040] uppercase">Local_Time:</p>
								<p className="text-xl font-display font-bold text-[#F5F5F5] italic tabular-nums">17:36:02 AST</p>
							</div>
						</div>

						<button className="flex items-center gap-3 text-[9px] text-[#215F96] hover:text-white transition-colors uppercase tracking-widest font-bold">
							BACK TO SUMMIT <ArrowUp size={12} />
						</button>
					</div>
				</div>

				{/* FINAL LEGAL / VERSION BAR */}
				<div className="mt-12 flex flex-col md:row justify-between items-center gap-6 text-[8px] font-mono text-[#202020] uppercase tracking-[0.5em]">
					<div className="flex gap-10">
						<span>ISHTAR_SYSTEMS_v1.0.4_BUILD_2025</span>
						<span className="hidden sm:inline">ALGORITHM: NEBUCHADNEZZAR_II</span>
					</div>
					<div className="flex gap-8">
						<span className="hover:text-[#404040] cursor-pointer transition-colors">Privacy_Protocol</span>
						<span className="hover:text-[#404040] cursor-pointer transition-colors">Terms_of_Access</span>
					</div>
				</div>
			</div>
		</footer>
	);
}
