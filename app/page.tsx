import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";
import Hero from "@/components/home/hero";
import Laboratory from "@/components/home/laboratory";
import ProfileStudio from "@/components/home/profile-studio";

export default function Home() {
	return (
		<div className="relative w-full overflow-hidden">
			{/* BACKGROUND GRID (Static Server Rendered) */}
			<div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0" />

			{/* SECTIONS */}
			<Hero />
			<Laboratory />
			<ProfileStudio />
			<CtaSection />
			<Footer />

			{/* Future sections like <GridLaboratory /> or <ProfileStudio /> will go here */}
		</div>
	);
}
