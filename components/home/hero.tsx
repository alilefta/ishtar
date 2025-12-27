// This is a Server Component by default in Next.js 15/16
import { ArrowRight, Box, Layers, Zap } from "lucide-react";
import ClientAnimationWrapper from "@/components/home/client-animation-wrapper";

export default function Hero() {
	return (
		<section className="relative min-h-screen w-full flex flex-col justify-center z-10 px-6">
			{/* LAPIS GLOW (Static) */}
			<div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#215F96] opacity-10 blur-[150px] rounded-full pointer-events-none" />

			<div className="container mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
					{/* LEFT CONTENT */}
					<div className="lg:col-span-7">
						<ClientAnimationWrapper type="fade-up">
							<div className="inline-flex items-center gap-3 px-4 py-2 border border-[#1A1A1A] bg-[#0D0D0D]/80 backdrop-blur-sm text-[#808080] text-[10px] tracking-[0.3em] uppercase mb-8">
								<Box size={14} className="text-[#215F96]" />
								Visual Laboratory // Babylon_OS
							</div>

							<h1 className="font-display text-8xl md:text-[11rem] font-bold text-[#F5F5F5] leading-[0.8] tracking-tighter uppercase italic mb-8">
								Ish<span className="text-[#215F96]">tar</span>
								<br />
								Gate.
							</h1>

							<p className="max-w-md text-[#808080] text-xl leading-relaxed mb-10">
								Design, test, and master your Instagram aesthetic in a monolithic UI environment. Built for the elite creator.
							</p>

							<div className="flex flex-wrap gap-6">
								<button className="group relative px-10 py-5 bg-[#215F96] text-white font-bold uppercase tracking-widest text-xs flex items-center gap-4 transition-transform active:scale-95">
									Launch Lab
									<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
								</button>
								<button className="px-10 py-5 border border-[#1A1A1A] text-[#F5F5F5] font-bold uppercase tracking-widest text-xs hover:bg-[#1A1A1A] transition-colors">
									Explore Systems
								</button>
							</div>
						</ClientAnimationWrapper>
					</div>

					{/* RIGHT PREVIEW */}
					<div className="lg:col-span-5 hidden lg:block">
						<ClientAnimationWrapper type="slide-left" delay={0.2}>
							<div className="relative aspect-[4/5] w-full bg-[#0D0D0D] border border-[#1A1A1A] p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
								{/* Mock Instagram Grid */}
								<div className="w-full h-full border border-[#1A1A1A] p-8 flex flex-col gap-8">
									<div className="flex items-center gap-5">
										<div className="w-20 h-20 rounded-full border-2 border-[#215F96] p-1">
											<div className="w-full h-full rounded-full bg-[#1A1A1A]" />
										</div>
										<div className="space-y-3">
											<div className="h-4 w-32 bg-[#1A1A1A]" />
											<div className="h-2 w-48 bg-[#1A1A1A]/50" />
										</div>
									</div>
									<div className="grid grid-cols-3 gap-2 flex-1">
										{[...Array(9)].map((_, i) => (
											<div key={i} className="bg-[#1A1A1A] aspect-square relative border border-[#050505]">
												<div className="absolute inset-0 hover:bg-[#215F96]/20 transition-colors cursor-crosshair" />
											</div>
										))}
									</div>
								</div>
								{/* Cultural coordinates */}
								<div className="absolute -bottom-4 -right-4 bg-[#215F96] text-white px-4 py-2 text-[10px] font-mono italic">32.5355° N, 44.4275° E</div>
							</div>
						</ClientAnimationWrapper>
					</div>
				</div>
			</div>

			{/* FOOTER BAR (Static) */}
			<div className="absolute bottom-0 left-0 w-full border-t border-[#1A1A1A] bg-[#050505]/50 backdrop-blur-lg">
				<div className="container mx-auto px-6 py-6 flex justify-between items-center text-[10px] font-mono text-[#404040] tracking-[0.4em] uppercase">
					<div className="flex gap-12">
						<span className="flex items-center gap-2 text-[#808080]">
							<Layers size={14} /> Grid_System: Active
						</span>
						<span className="flex items-center gap-2 text-[#808080]">
							<Zap size={14} /> Engine: Stable
						</span>
					</div>
					<div className="hidden sm:block">Built in Babylon // ©2025</div>
				</div>
			</div>
		</section>
	);
}
