import { Sparkles, TrendingUp, Cpu } from "lucide-react";

export default function AuraMetrics() {
	return (
		<div className="h-full flex flex-col">
			<div className="space-y-12 flex-1">
				{/* MAIN SCORE: Monolithic Display */}
				<div className="space-y-2">
					<div className="flex items-center gap-2 text-[#215F96] mb-4">
						<Sparkles size={14} />
						<span className="text-[10px] font-mono tracking-[0.4em] uppercase">Visual_Harmony</span>
					</div>
					<div className="flex items-baseline gap-4">
						<span className="font-display text-8xl font-black text-[#F5F5F5] italic tracking-tighter leading-none">94</span>
						<span className="text-[#215F96] text-4xl font-display font-bold italic">/100</span>
					</div>
				</div>
				{/* DENSE METADATA LIST */}
				<div className="space-y-8 border-l border-[#1A1A1A] pl-6 py-2">
					<div className="group space-y-2">
						<div className="flex justify-between text-[9px] uppercase tracking-widest text-[#404040]">
							<span>Saturation_Index</span>
							<span className="text-[#215F96] font-mono">+12.4%</span>
						</div>
						<div className="h-0.5 w-full bg-[#1A1A1A] relative overflow-hidden">
							<div className="absolute inset-0 bg-[#215F96] w-[75%] shadow-[0_0_10px_#215F96]" />
						</div>
					</div>

					<div className="group space-y-2">
						<div className="flex justify-between text-[9px] uppercase tracking-widest text-[#404040]">
							<span>Contrast_Ratio</span>
							<span className="text-[#215F96] font-mono">OPTIMAL</span>
						</div>
						<div className="h-0.5 w-full bg-[#1A1A1A] relative overflow-hidden">
							<div className="absolute inset-0 bg-[#215F96] w-[90%] shadow-[0_0_10px_#215F96]" />
						</div>
					</div>
				</div>
				{/* SYSTEM TERMINAL READOUT (Fills space with visual density) */}
				<div className="bg-[#0D0D0D] border border-[#1A1A1A] p-4 font-mono text-[8px] text-[#404040] space-y-1">
					<p className="text-[#215F96]">$ ishtar --analyze feed_01</p>
					<p>{"> CHECKING CHROMATIC RHYTHM... DONE"}</p>
					<p>{"> CALCULATING GRID TENSION... 0.042ms"}</p>
					<p>{"> PREDICTING AUDIENCE RETENTION... HIGH"}</p>
					<p className="animate-pulse">_</p>
				</div>
				{""}{" "}
			</div>

			{/* FOOTER WIDGET */}
			<div className="mt-auto pt-10 flex gap-6 border-t border-[#1A1A1A]">
				<div className="flex-1 flex flex-col gap-1">
					<span className="text-[8px] text-[#404040] uppercase tracking-widest flex items-center gap-1">
						<TrendingUp size={10} /> Growth_Potential
					</span>
					<span className="text-xl font-display font-bold text-[#F5F5F5]">EXCEPTIONAL</span>
				</div>
				<div className="flex items-center justify-center p-3 border border-[#1A1A1A] bg-[#0D0D0D]">
					<Cpu size={24} className="text-[#215F96]" />
				</div>
			</div>
		</div>
	);
}
