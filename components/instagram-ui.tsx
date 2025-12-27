"use client";
import React, { useState } from "react";
import { Grid, Bookmark, UserSquare2, Settings2, Plus } from "lucide-react";

type Brand = {
	username: string;
	displayName: string;
	bio: string;
	link: string;
	avatar: string; // High contrast B&W
	stats: { posts: number; followers: string; following: number };
	theme: string; // High contrast black/white/orange
};

export const brands: Brand[] = [
	{
		username: "exalok",
		displayName: "Ali Mohsin | The Skeptic’s Journal",
		bio: "Software Engineer • Dental Tech • Polymath\nDeconstructing tech, science & social judgment.\nCurious by nature. Skeptical by design.",
		link: "linktr.ee/exalok",
		avatar: "/avatars/exalok-bw.jpg", // High contrast B&W
		stats: { posts: 189, followers: "17.8K", following: 662 },
		theme: "skeptic", // High contrast black/white/orange
	},
	{
		username: "alidotdev",
		displayName: "Ali Mohsin | Blueprint Lab",
		bio: "Building systems at the intersection of bits and bones.\nSoftware Engineering & Dental Technology.\nArchitecture. Precision. Documentation.",
		link: "ali.dev",
		avatar: "/avatars/alidotdev-tech.jpg",
		stats: { posts: 42, followers: "1.2K", following: 150 },
		theme: "blueprint", // Charcoal/Lime/Mono
	},
];

const InstagramUI = () => {
	const [activeBrand, setActiveBrand] = useState<Brand>(brands[0]);
	const user = activeBrand;

	return (
		<div className="min-h-screen bg-[#050505] text-white p-8 font-sans selection:bg-[#FF4D00]">
			{/* TOOL HEADER / DEBUGGER UI */}
			<div className="max-w-5xl mx-auto mb-12 flex justify-between items-center border-b border-white/10 pb-6">
				<div className="font-mono text-xs tracking-tighter uppercase">
					<span className="text-[#FF4D00]">●</span> Brand Lab v1.0 / {user.username}
				</div>
				<div className="flex gap-4">
					<button
						onClick={() => setActiveBrand(brands[0])}
						className={`px-4 py-1 text-xs font-mono border ${activeBrand.username === "exalok" ? "bg-white text-black border-white" : "border-white/20 text-white/50"}`}
					>
						SKEPTIC_JOURNAL
					</button>
					<button
						onClick={() => setActiveBrand(brands[1])}
						className={`px-4 py-1 text-xs font-mono border ${activeBrand.username === "alidotdev" ? "bg-white text-black border-white" : "border-white/20 text-white/50"}`}
					>
						BLUEPRINT_LAB
					</button>
				</div>
			</div>

			{/* INSTAGRAM SIMULATOR CONTAINER */}
			<div className="max-w-[400px] mx-auto bg-black border border-white/10 shadow-2xl rounded-[40px] overflow-hidden aspect-[9/19.5] relative">
				{/* Mock OS Header */}
				<div className="h-10 flex justify-between items-center px-8 pt-4 opacity-50 text-[10px] font-mono">
					<span>9:41</span>
					<div className="flex gap-1">
						<span>LTE</span>
						<span>100%</span>
					</div>
				</div>

				{/* IG Profile Content */}
				<div className="p-5">
					{/* Header */}
					<div className="flex justify-between items-center mb-6">
						<span className="font-bold text-lg">{user.username}</span>
						<div className="flex gap-4">
							<Plus size={20} />
							<Settings2 size={20} />
						</div>
					</div>

					{/* Stats Row */}
					<div className="flex items-center justify-between mb-6">
						<div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#FF4D00] to-white p-[2px]">
							<div className="w-full h-full rounded-full bg-black border-2 border-black overflow-hidden">
								<img src={user.avatar} alt="Avatar" className="w-full h-full object-cover grayscale" />
							</div>
						</div>
						<div className="flex gap-6 text-center">
							<div>
								<p className="font-bold">{user.stats.posts}</p>
								<p className="text-[10px] opacity-60">Posts</p>
							</div>
							<div>
								<p className="font-bold">{user.stats.followers}</p>
								<p className="text-[10px] opacity-60">Followers</p>
							</div>
							<div>
								<p className="font-bold">{user.stats.following}</p>
								<p className="text-[10px] opacity-60">Following</p>
							</div>
						</div>
					</div>

					{/* Bio Section */}
					<div className="text-sm mb-6 leading-relaxed">
						<p className="font-bold">{user.displayName}</p>
						<p className="whitespace-pre-line opacity-80">{user.bio}</p>
						<p className="text-blue-400 mt-1">🔗 {user.link}</p>
					</div>

					{/* Action Buttons */}
					<div className="grid grid-cols-2 gap-2 mb-8">
						<button className="bg-white/10 py-2 rounded-lg text-xs font-bold">Edit Profile</button>
						<button className="bg-white/10 py-2 rounded-lg text-xs font-bold">Share Profile</button>
					</div>

					{/* Tabs */}
					<div className="flex justify-around border-t border-white/10 pt-4 mb-4 opacity-50">
						<Grid size={20} className="text-white opacity-100" />
						<UserSquare2 size={20} />
						<Bookmark size={20} />
					</div>

					{/* THE GRID - Where the magic happens */}
					<div className="grid grid-cols-3 gap-[2px]">
						{/* Replace these placeholders with your Component instances */}
						{[...Array(9)].map((_, i) => (
							<div key={i} className="aspect-square bg-white/5 border border-white/5 flex items-center justify-center relative group cursor-pointer overflow-hidden">
								{i === 0 ? (
									/* Live Preview of your new post */
									<div className="scale-[0.28] w-[400px] h-[400px]">
										{/* DROP YOUR POST COMPONENT HERE */}
										<div className="w-full h-full bg-black flex flex-col justify-center p-8 border-4 border-[#FF4D00]">
											<h1 className="text-white text-5xl font-serif">Logic of Social Judgment</h1>
										</div>
									</div>
								) : (
									<span className="text-[8px] font-mono opacity-20">POST_00{9 - i}</span>
								)}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default InstagramUI;
