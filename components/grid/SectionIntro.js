import React from "react";

/** Front page section opening: mono label, heading and an optional action. */
export default function SectionIntro({ label, title, action, children }) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-6">
			<div>
				<p className="mb-5 label text-ink">[ {label} ]</p>
				<h2
					className="text-[36px] lg:text-[52px] font-bold text-ink"
					style={{ lineHeight: 1.06, letterSpacing: "-0.03em" }}
				>
					{title}
				</h2>
				{children}
			</div>
			{action}
		</div>
	);
}
