import React from "react";
import {
	SiFigma,
	SiReact,
	SiNextdotjs,
	SiTailwindcss,
	SiSanity,
	SiWordpress,
	SiTypescript,
	SiPayloadcms,
	SiShopify,
	SiPhp,
	SiGithub,
} from "react-icons/si";
import userData from "@constants/data";
import SectionIntro from "@components/grid/SectionIntro";
import { WEEKS } from "@lib/pushChart";

const STACK = [
	{ name: "Figma", Icon: SiFigma },
	{ name: "React", Icon: SiReact },
	{ name: "Next.js", Icon: SiNextdotjs },
	{ name: "TypeScript", Icon: SiTypescript },
	{ name: "Tailwind", Icon: SiTailwindcss },
	{ name: "Sanity", Icon: SiSanity },
	{ name: "Payload CMS", Icon: SiPayloadcms },
	{ name: "PHP", Icon: SiPhp },
	{ name: "WordPress", Icon: SiWordpress },
	{ name: "Shopify Liquid", Icon: SiShopify },
];

// The name takes columns 1–6 of the 18-column grid; weeks fill 7–18.
const weekCol = (week) => `${6 + week} / ${7 + week}`;
const weeks = Array.from({ length: WEEKS }, (_, i) => i + 1);

/**
 * repositories come from layoutRepos() in getStaticProps:
 * each has week (1–12), pushedLabel ("9 Dec") and shade (1 = newest push day).
 */
export default function LatestCode({ repositories, months }) {
	const repos = repositories || [];

	return (
		<section className="rule">
			<div className="frame cross band">
				<div className="inner">
					<SectionIntro
						label="Code"
						title="What I've pushed lately"
						action={
							<a href={userData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="btn">
								<SiGithub size={16} aria-hidden="true" />
								GitHub
							</a>
						}
					/>

					{repos.length ? (
						<div className="mt-[72px]">
							{/* Month labels above the weeks (desktop) */}
							<div className="hidden h-8 lg:grid grid-18" aria-hidden="true">
								{(months || []).map(({ week, label }) => (
									<span key={week} className="self-center pl-2 label meta place" style={{ "--col": weekCol(week) }}>
										{label}
									</span>
								))}
							</div>

							<ul className="border-t border-line">
								{repos.map((repo) => (
									<li key={repo.id}>
										<a
											href={repo.html_url}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-stretch h-16 border-b lg:grid grid-18 border-line group"
										>
											<span
												className="flex flex-col justify-center flex-1 min-w-0 pr-4 place"
												style={{ "--col": "1 / 7", "--row": "1" }}
											>
												<span className="font-mono text-base font-medium truncate text-ink group-hover:underline">
													{repo.name}
												</span>
												<span className="mt-0.5 label meta">{repo.language || "Other"}</span>
											</span>

											{weeks.map((week) => (
												<span
													key={week}
													aria-hidden="true"
													className={`hidden lg:block border-l border-line place ${week === WEEKS ? "border-r" : ""}`}
													style={{ "--col": weekCol(week), "--row": "1" }}
												/>
											))}

											<span
												className="relative flex items-center justify-center flex-none w-16 lg:w-auto lg:ml-px place"
												style={{
													"--col": weekCol(repo.week),
													"--row": "1",
													background: `var(--push-${repo.shade})`,
													color: `var(--push-${repo.shade}-fg)`,
												}}
											>
												<span className="font-mono text-[11px]">
													<span className="sr-only">Last push </span>
													{repo.pushedLabel}
												</span>
											</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					) : (
						<p className="mt-[72px] text-base text-muted">Couldn&apos;t load repositories right now.</p>
					)}

					{/* Tools */}
					<ul className="flex flex-wrap justify-center max-w-[832px] mx-auto mt-28 gap-x-10 gap-y-6">
						{STACK.map((tool) => (
							<li key={tool.name} className="flex items-center gap-2.5">
								<tool.Icon size={18} className="text-ink" aria-hidden="true" />
								<span className="text-[17px] font-medium text-ink">{tool.name}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
