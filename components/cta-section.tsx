"use client";

import { ArrowUpRight, Zap, ShieldCheck, Globe } from "lucide-react";

export default function CtaSection() {
	return (
		<section className="relative py-40 bg-[#050505] overflow-hidden border-t border-[#1A1A1A]">
			{/* LAPIS LIGHT LEAK */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[400px] bg-[#215F96] opacity-[0.07] blur-[160px] rounded-full pointer-events-none" />

			<div className="container mx-auto px-6 relative z-10 text-center">
				<div className="inline-flex items-center gap-3 px-4 py-2 border border-[#215F96]/30 bg-[#215F96]/5 text-[#215F96] text-[10px] tracking-[0.5em] uppercase mb-12 animate-pulse">
					<Zap size={14} />
					Protocol_Finalize // Ready_to_Build
				</div>

				<h2 className="font-display text-7xl md:text-[13rem] font-bold text-[#F5F5F5] leading-[0.8] tracking-tighter uppercase italic mb-16">
					Claim <br />
					The <span className="text-[#215F96]">Gate.</span>
				</h2>

				<div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-24">
					<button className="group relative px-16 py-8 bg-[#215F96] text-white font-black uppercase tracking-[0.4em] text-sm overflow-hidden transition-transform active:scale-95 shadow-[0_0_50px_rgba(33,95,150,0.3)]">
						<span className="relative z-10 flex items-center gap-4">
							Initialize Lab <ArrowUpRight size={20} />
						</span>
						<div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
					</button>

					<div className="flex flex-col items-start gap-2 text-[10px] font-mono text-[#404040] uppercase tracking-widest text-left">
						<div className="flex items-center gap-2">
							<ShieldCheck size={12} className="text-[#215F96]" /> No Credit Card Required
						</div>
						<div className="flex items-center gap-2">
							<Globe size={12} className="text-[#215F96]" /> Global Access Enabled
						</div>
					</div>
				</div>

				{/* Technical metadata footer for the CTA section */}
				<div className="flex justify-center gap-12 border-t border-[#1A1A1A] pt-10 opacity-30">
					{["SYS_ID: 001", "ENV: PROD", "LOC: BABYLON"].map((item) => (
						<span key={item} className="text-[9px] font-mono text-[#808080] tracking-[0.4em]">
							{item}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
