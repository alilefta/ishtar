import React from "react";

const SkepticSlideTwo = () => {
	return (
		<div className="relative w-[1080px] h-[1350px] bg-black text-white p-20 font-serif overflow-hidden flex flex-col justify-between border-[1px] border-white/10">
			{/* 1. GRAIN OVERLAY (Essential for the Editorial Look) */}
			<div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

			{/* 2. TOP TECHNICAL NAV */}
			<div className="flex justify-between items-center font-mono text-sm tracking-[0.3em] text-white/40 uppercase">
				<div className="flex items-center gap-3">
					<span className="w-2 h-2 bg-[#FF4D00] rounded-full animate-pulse"></span>
					<span>Analysis: Algorithm of the Ego</span>
				</div>
				<span>Step_02 // Deconstruction</span>
			</div>

			{/* 3. THE CORE CONTENT (ASIMMETRIC GRID) */}
			<div className="relative z-10 grid grid-cols-12 gap-8 h-full items-center">
				{/* Left Vertical Label (Mono) */}
				<div className="col-span-1 [writing-mode:vertical-lr] rotate-180 font-mono text-xs tracking-widest text-[#FF4D00] opacity-50 uppercase border-r border-white/10 py-4">
					Evolutionary.Data.Point — 001.04
				</div>

				{/* Center Content */}
				<div className="col-span-11 pl-12 space-y-24">
					{/* ARABIC SECTION (The "Biological" Truth) */}
					<div className="space-y-6 text-right">
						<span className="font-mono text-xs text-[#FF4D00] block mb-2 tracking-widest uppercase">{"// المنطق البيولوجي"}</span>
						<h2 className="text-[90px] font-bold leading-[1.1] dir-rtl" style={{ fontFamily: "Noto Naskh Arabic, serif" }}>
							الحكم ليس خياراً، بل <br />
							<span className="text-transparent bg-clip-text bg-gradient-to-l from-white to-white/40">خوارزمية بقاء.</span>
						</h2>
					</div>

					{/* THE DIVIDER LINE (Engineering Aesthetic) */}
					<div className="relative w-full h-[1px] bg-white/10">
						<div className="absolute top-[-4px] left-0 w-2 h-2 bg-[#FF4D00] rounded-full"></div>
						<div className="absolute top-[-4px] right-0 w-2 h-2 border border-white/40 rounded-full"></div>
					</div>

					{/* ENGLISH SECTION (The "Modern" Error) */}
					<div className="max-w-2xl space-y-6">
						<span className="font-mono text-xs text-[#FF4D00] block mb-2 tracking-widest uppercase">{"// System Corruption"}</span>
						<h3 className="text-5xl italic font-light leading-tight tracking-tight text-white/90">
							We judge to categorize threats. <br />
							The modern error is <span className="text-[#FF4D00] not-italic font-bold">confusing</span> tribe safety with individual ego.
						</h3>
					</div>
				</div>
			</div>

			{/* 4. FOOTER METADATA */}
			<div className="flex justify-between items-end border-t border-white/10 pt-10">
				<div className="font-mono text-xs space-y-2 opacity-50">
					<p>LOGIC_GATE: STATUS_ACTIVE</p>
					<p>SOURCE: ANTHROPOLOGICAL_OBSERVATION</p>
				</div>
				<div className="text-right">
					<p className="font-mono text-xs tracking-tighter uppercase mb-2">Ref: Skeptic's Journal</p>
					<div className="text-3xl font-bold tracking-tighter italic">@EXALOK</div>
				</div>
			</div>
		</div>
	);
};

export default SkepticSlideTwo;
