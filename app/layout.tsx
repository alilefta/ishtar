import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	variable: "--font-display",
});
export const metadata: Metadata = {
	title: "ISHTAR | Visual Laboratory",
	description: "High-fidelity Instagram UI/UX testing and aesthetic curation.",
};
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="dark">
			<body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
				{/* GLOBAL NAVIGATION (Optional - Can be added here later) */}
				<main>{children}</main>
			</body>
		</html>
	);
}
