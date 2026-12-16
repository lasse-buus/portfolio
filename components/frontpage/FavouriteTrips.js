import React from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { sanityConfig } from "@lib/sanityConfig";
import SectionIntro from "@components/grid/SectionIntro";
import { cellStyle } from "@components/grid/cells";
import { monthYear } from "@lib/dates";

const builder = imageUrlBuilder(sanityConfig);

// Where the four newest trips sit on the 18-column, 64px-row grid (desktop)
const SLOTS = [
	{ col: "11 / 16", row: "1 / 8" },
	{ col: "1 / 6", row: "6 / 13" },
	{ col: "7 / 11", row: "10 / 16" },
	{ col: "13 / 18", row: "9 / 16" },
];

// Decorative squares: [col, row, colour], counted from the centre line and the top of the grid
const SQUARES = [
	[-4, 7, "var(--brand)"],
	[0, 3, "var(--tint-1)"],
	[-3, 8, "var(--tint-1)"],
	[8, 7, "var(--tint-1)"],
	[6, 0, "var(--tint-2)"],
	[-9, 13, "var(--tint-2)"],
];

const NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const countWord = (n) => NUMBERS[n] || String(n);

function TripCard({ trip, slot, sizes }) {
	const cover = trip.images?.[0];
	return (
		<Link
			href={`/trips/${trip.slug.current}`}
			className="flex flex-col h-[280px] lg:h-auto p-2 pb-0 border rounded-md lift place bg-page border-line shadow-card"
			style={slot ? { "--col": slot.col, "--row": slot.row } : undefined}
		>
			<span className="relative flex-1 overflow-hidden rounded-[3px] bg-surface">
				{cover ? (
					<Image
						src={builder.image(cover).width(800).auto("format").url()}
						alt=""
						fill
						sizes={sizes}
						className="object-cover"
					/>
				) : null}
			</span>
			<span className="flex items-center justify-between gap-2 px-1 py-2.5">
				<span className="truncate label text-ink">↳ {trip.title}</span>
				<span className="flex-none hidden sm:inline label meta">{monthYear(trip.releaseDate)}</span>
			</span>
		</Link>
	);
}

export default function FavouriteTrips({ trips }) {
	const items = trips?.tripsData || [];
	const { trips: tripCount = 0, photos = 0, since } = trips?.stats || {};

	return (
		<section className="relative rule">
			<div className="frame cross band">
				{/* Grid lines start 32px below the section top, so they meet the cards */}
				<div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden xl:block blueprint" style={{ top: 32 }} />

				<div className="relative inner grid-18" style={{ gridAutoRows: "64px" }}>
					<div aria-hidden="true" className="absolute inset-0 hidden pointer-events-none xl:block">
						{SQUARES.map(([col, row, bg]) => (
							<span key={`${col}-${row}`} className="absolute" style={{ ...cellStyle(col, row), background: bg }} />
						))}
					</div>

					<div className="relative place" style={{ "--col": "1 / 9", "--row": "1 / 5" }}>
						<SectionIntro
							label="Trips"
							title="Away from the desk"
							action={
								<Link href="/trips" className="btn">
									All trips
								</Link>
							}
						>
							{tripCount ? (
								<p className="mt-4 text-base text-muted" style={{ lineHeight: 1.6 }}>
									{photos} photos from {countWord(tripCount)} {tripCount === 1 ? "trip" : "trips"}
									{since ? ` since ${since}` : ""}.
								</p>
							) : null}
						</SectionIntro>
					</div>

					{/* Phone and tablet: two columns under the heading */}
					{items.length ? (
						<div className="grid grid-cols-2 gap-4 mt-[72px] lg:hidden">
							{items.map((trip) => (
								<TripCard key={trip.slug.current} trip={trip} sizes="50vw" />
							))}
						</div>
					) : null}

					{/* Desktop: cards snap to the grid */}
					{items.map((trip, i) =>
						SLOTS[i] ? (
							<div key={trip.slug.current} className="hidden lg:contents">
								<TripCard trip={trip} slot={SLOTS[i]} sizes="320px" />
							</div>
						) : null
					)}
				</div>
			</div>
		</section>
	);
}
