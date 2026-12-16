import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import userData from "@constants/data";
import { cellStyle } from "@components/grid/cells";

// This section is brand green in both light and dark mode, so its colours are fixed.
const GREEN = "#133e34";
const SQUARES = [
	[-9, 2, "#9ee0bf"],
	[-8, 3, "#1d4a3f"],
	[8, 1, "#1d4a3f"],
	[7, 5, "#1d4a3f"],
	[-8, 6, "#1b473c"],
];

const tileClass =
	"flex flex-col justify-between h-[124px] p-5 text-left transition-colors bg-[#133e34] hover:bg-[#1a4a3e] focus-visible:bg-[#1a4a3e]";

function Tile({ label, value }) {
	return (
		<>
			<span className="label" style={{ color: "#cfe0d9" }}>
				{label}
			</span>
			<span className="flex items-center justify-between gap-3 text-[17px] font-medium text-white">
				<span className="truncate">{value}</span>
				<span aria-hidden="true">↗</span>
			</span>
		</>
	);
}

function EmailTile() {
	const [copied, setCopied] = useState(false);
	const timer = useRef();

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(userData.email);
			setCopied(true);
			clearTimeout(timer.current);
			timer.current = setTimeout(() => setCopied(false), 2000);
		} catch {
			// No clipboard access (old browser, insecure context): open the mail app instead
			window.location.href = `mailto:${userData.email}`;
		}
	};

	return (
		<button type="button" onClick={copy} className={tileClass}>
			<span className="label" style={{ color: "#cfe0d9" }} aria-live="polite">
				{copied ? "Copied" : "Email, click to copy"}
			</span>
			<span className="flex items-center justify-between gap-3 text-[17px] font-medium text-white">
				<span className="truncate">{userData.email}</span>
				<span aria-hidden="true">⧉</span>
			</span>
		</button>
	);
}

export default function ContactCta() {
	const linkedin = userData.socialLinks.linkedin;
	const github = userData.socialLinks.github;

	return (
		<section className="on-green" style={{ background: GREEN, "--grid-line": "#23493f" }}>
			<div className="relative overflow-hidden frame" style={{ borderColor: "#2c5449" }}>
				<div aria-hidden="true" className="absolute inset-0 blueprint" />
				<div aria-hidden="true" className="absolute inset-0 hidden pointer-events-none xl:block">
					{SQUARES.map(([col, row, bg]) => (
						<span key={`${col}-${row}`} className="absolute" style={{ ...cellStyle(col, row), background: bg }} />
					))}
				</div>

				<div className="relative flex flex-col items-center px-5 text-center lg:px-0 py-32">
					<p className="label" style={{ color: "#cfe0d9" }}>
						[ Get in touch ]
					</p>
					<h2
						className="mt-5 max-w-[900px] text-[46px] md:text-[88px] font-bold text-white"
						style={{ lineHeight: 1, letterSpacing: "-0.045em" }}
					>
						Let&apos;s build something together.
					</h2>
					<Link
						href="/contact"
						className="inline-flex items-center h-[52px] px-7 mt-12 text-base font-medium bg-white rounded-full transition-colors hover:bg-[#cfe0d9]"
						style={{ color: GREEN }}
					>
						Send a message
					</Link>

					<div
						className="grid w-full gap-px mt-24 border lg:grid-cols-3 lg:w-[769px] lg:self-start lg:ml-[calc(50%-384px)]"
						style={{ background: "#3a6357", borderColor: "#3a6357" }}
					>
						<EmailTile />
						<a href={linkedin} target="_blank" rel="noopener noreferrer" className={tileClass}>
							<Tile label="LinkedIn" value="Lasse Buus Nielsen" />
						</a>
						<a href={github} target="_blank" rel="noopener noreferrer" className={tileClass}>
							<Tile label="GitHub" value={github.replace(/^https?:\/\/(www\.)?/, "")} />
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
