"use client";

import React, { useEffect, useState } from "react";

export default function ClientAnimationWrapper({ children, type = "fade-up", delay = 0 }: { children: React.ReactNode; type?: "fade-up" | "slide-left"; delay?: number }) {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setVisible(true), 100);
		return () => clearTimeout(timer);
	}, []);

	const animations = {
		"fade-up": `transition-all duration-1000 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`,
		"slide-left": `transition-all duration-1000 ease-out ${visible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"}`,
	};

	return (
		<div className={animations[type]} style={{ transitionDelay: `${delay}s` }}>
			{children}
		</div>
	);
}
