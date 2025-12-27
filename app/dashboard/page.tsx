import PreviewPanel from "@/components/dashboard/preview-panel";
import EditorPanel from "@/components/dashboard/editor-panel";

export default function DashboardPage() {
	return (
		<>
			{/* PREVIEW: 40% */}
			<section className="w-[40%] bg-[#080808] relative overflow-hidden flex flex-col">
				<PreviewPanel />
			</section>

			{/* EDITOR: 60% */}
			<section className="w-[60%] bg-[#050505] border-l border-[#1A1A1A] overflow-y-auto custom-scrollbar">
				<EditorPanel />
			</section>
		</>
	);
}
