import React from "react";
import SectionIntro from "@components/grid/SectionIntro";

// Colours come from CSS variables in globals.css so the drawings follow dark mode
const v = (name) => `var(--${name})`;

const Art = ({ children }) => (
	<svg aria-hidden="true" viewBox="0 0 321 193" fill="none" className="block w-full h-auto">
		<path
			d="M0 .5H321M0 64.5H321M0 128.5H321M0 192.5H321M.5 0V193M64.5 0V193M128.5 0V193M192.5 0V193M256.5 0V193M320.5 0V193"
			style={{ stroke: v("line") }}
		/>
		{children}
	</svg>
);

const DesignArt = () => (
	<Art>
		<rect x="64.5" y="64.5" width="128" height="64" style={{ fill: v("tint-1"), stroke: v("art-ink") }} />
		<rect x="193" y="1" width="63" height="63" style={{ fill: v("tint-2") }} />
		{[
			[64, 64],
			[64, 128],
			[192, 64],
			[192, 128],
		].map(([x, y]) => (
			<rect
				key={`${x}-${y}`}
				x={x - 3.5}
				y={y - 3.5}
				width="8"
				height="8"
				style={{ fill: v("art-paper"), stroke: v("art-ink") }}
			/>
		))}
		<path d="M208 140l7 24 5-10 10-5z" style={{ fill: v("art-ink") }} />
	</Art>
);

const WebArt = () => (
	<Art>
		<rect x="64.5" y="32.5" width="192" height="128" rx="4" style={{ fill: v("art-paper"), stroke: v("art-ink") }} />
		<path d="M64.5 52.5H256.5" style={{ stroke: v("art-ink") }} />
		<circle cx="76" cy="42.5" r="2.5" style={{ fill: v("art-ink") }} />
		<circle cx="85" cy="42.5" r="2.5" style={{ fill: v("art-mid") }} />
		<circle cx="94" cy="42.5" r="2.5" style={{ fill: v("art-mid") }} />
		<path d="M80 74H168M80 88H144" strokeWidth="6" style={{ stroke: v("art-ink") }} />
		<path d="M80 108H160M80 118H152" strokeWidth="3" style={{ stroke: v("art-soft") }} />
		<rect x="193" y="65" width="63" height="63" style={{ fill: v("art-ink") }} />
	</Art>
);

const AppArt = () => (
	<Art>
		<rect x="32.5" y="32.5" width="192" height="128" rx="4" style={{ fill: v("art-paper"), stroke: v("art-ink") }} />
		<path d="M80.5 32.5V160.5" style={{ stroke: v("art-ink") }} />
		<path d="M44 50H68M44 64H62M44 78H66" strokeWidth="3" style={{ stroke: v("art-mid") }} />
		<rect x="96" y="48" width="48" height="36" style={{ fill: v("tint-1") }} />
		<rect x="152" y="48" width="48" height="36" style={{ fill: v("tint-1") }} />
		<path d="M96 104H200M96 118H176" strokeWidth="3" style={{ stroke: v("art-soft") }} />
		<rect x="204.5" y="64.5" width="64" height="112" rx="8" style={{ fill: v("art-ink"), stroke: v("art-ink") }} />
		<path d="M218 84H255M218 96H244" strokeWidth="3" style={{ stroke: v("art-on-ink") }} />
		<rect x="218" y="146" width="37" height="14" rx="7" style={{ fill: v("art-on-ink") }} />
	</Art>
);

const services = [
	{
		Art: DesignArt,
		title: "UI/UX design",
		text: "Flows, design systems and finished screens in Figma, for any platform.",
	},
	{
		Art: WebArt,
		title: "Web development",
		text: "Websites that load fast and are easy to keep up to date, in Next.js, Sanity or WordPress.",
	},
	{
		Art: AppArt,
		title: "Application development",
		text: "Web apps and tools, designed, built and documented.",
	},
];

export default function Services() {
	return (
		<section className="rule">
			<div className="frame cross band">
				<div className="inner grid-18">
					<div className="place" style={{ "--col": "1 / 8" }}>
						<SectionIntro label="What I do" title="From the first frame to production code" />
					</div>

					<ul className="flex flex-col gap-16 mt-[72px] lg:mt-0 place"
						style={{ "--col": "9 / 19" }}>
						{services.map(({ Art, title, text }) => (
							<li key={title} className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
								<div className="w-full max-w-[320px] lg:w-[320px] flex-none">
									<Art />
								</div>
								<div>
									<h3 className="text-[22px] font-bold tracking-tight text-ink">{title}</h3>
									<p className="mt-2 text-base text-muted" style={{ lineHeight: 1.6 }}>
										{text}
									</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
