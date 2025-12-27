"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLaboratoryStore } from "@/store/use-laboratory-store";
import PhoneMonolith from "@/components/dashboard/preview/phone-monolith";
import PreviewControls from "@/components/dashboard/preview/preview-controls";
import { cn } from "@/lib/utils";

export default function PreviewPanel() {
	const { zoomLevel, applyZoom } = useLaboratoryStore();
	const viewportRef = useRef<HTMLDivElement>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [isCtrlPressed, setIsCtrlPressed] = useState(false);
	const [coords, setCoords] = useState({ startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });

	// 1. GLOBAL KEY LISTENERS (For Cursor States)
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Control") setIsCtrlPressed(true);
		};
		const handleKeyUp = (e: KeyboardEvent) => {
			if (e.key === "Control") setIsCtrlPressed(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("keyup", handleKeyUp);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("keyup", handleKeyUp);
		};
	}, []);

	// 2. ZOOM LOGIC
	useEffect(() => {
		const handleWheel = (e: WheelEvent) => {
			if (e.ctrlKey) {
				e.preventDefault();
				applyZoom(e.deltaY > 0 ? -0.1 : 0.1);
			}
		};
		const v = viewportRef.current;
		v?.addEventListener("wheel", handleWheel, { passive: false });
		return () => v?.removeEventListener("wheel", handleWheel);
	}, [applyZoom]);

	// 3. PANNING LOGIC
	const onMouseDown = (e: React.MouseEvent) => {
		if (!e.ctrlKey) return;
		setIsDragging(true);
		const v = viewportRef.current;
		if (v)
			setCoords({
				startX: e.pageX - v.offsetLeft,
				startY: e.pageY - v.offsetTop,
				scrollLeft: v.scrollLeft,
				scrollTop: v.scrollTop,
			});
	};

	const onMouseMove = (e: React.MouseEvent) => {
		if (!isDragging || !e.ctrlKey) return;
		const v = viewportRef.current;
		if (v) {
			v.scrollLeft = coords.scrollLeft - (e.pageX - v.offsetLeft - coords.startX) * 1.8;
			v.scrollTop = coords.scrollTop - (e.pageY - v.offsetTop - coords.startY) * 1.8;
		}
	};

	return (
		<div className="relative flex-1 h-full flex flex-col bg-[#050505] overflow-hidden">
			<PreviewControls />

			{/* VIEWPORT: Use flex-col and items-center to keep phone visible */}
			<div
				ref={viewportRef}
				onMouseDown={onMouseDown}
				onMouseMove={onMouseMove}
				onMouseUp={() => setIsDragging(false)}
				onMouseLeave={() => setIsDragging(false)}
				className={cn(
					"flex-1 overflow-auto custom-scrollbar relative pt-32 pb-[600px] flex flex-col items-center",
					isDragging ? "cursor-grabbing" : isCtrlPressed ? "cursor-grab" : "cursor-default"
				)}
			>
				{/* Background Grid stays fixed */}
				<div className="fixed inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

				<motion.div animate={{ scale: zoomLevel }} transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }} className="origin-top flex-shrink-0">
					<PhoneMonolith />
				</motion.div>
			</div>

			{/* SYSTEM STATUS */}
			<div className="h-10 border-t border-white/5 bg-[#050505] flex items-center justify-between px-6 z-50 text-[9px] font-mono text-[#404040] uppercase tracking-widest">
				<div className="flex gap-6">
					<span className="text-[#215F96]">● CANVAS_STABLE</span>
					<span>Zoom: {Math.round(zoomLevel * 100)}%</span>
				</div>
				<div className="hidden sm:block">CTRL + WHEEL ZOOM // CTRL + DRAG PAN</div>
			</div>
		</div>
	);
}
