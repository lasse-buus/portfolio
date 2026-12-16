import React from "react";
import Link from "next/link";
import Image from "next/image";
import SectionIntro from "@components/grid/SectionIntro";
import { ArrowIcon } from "@components/grid/Section";
import { dayMonthYear } from "@lib/dates";

export default function FavouritePosts({ posts }) {
	const [newest, ...rest] = posts?.postsData || [];

	return (
		<section className="rule">
			<div className="frame cross band">
				<div className="inner">
					<SectionIntro
						label="Articles"
						title="Notes on design and code"
						action={
							<Link href="/blog" className="btn">
								All articles
							</Link>
						}
					/>

					{newest ? (
						<div className="mt-[72px]">
							<Link href={`/blog/${newest.slug.current}`} className="items-end grid-18 group">
								<div className="place" style={{ "--col": "1 / 12" }}>
									<div className="media aspect-w-16 aspect-h-9">
										{newest.imagefrontpage?.url ? (
											<Image
												src={newest.imagefrontpage.url}
												alt=""
												fill
												sizes="(max-width: 1024px) 100vw, 704px"
												className="object-cover"
											/>
										) : null}
									</div>
								</div>
								<div className="mt-6 lg:mt-0 place" style={{ "--col": "13 / 19" }}>
									<p className="label meta">{dayMonthYear(newest.releaseDate)}</p>
									<h3 className="mt-3 text-[26px] lg:text-[30px] font-bold leading-tight tracking-tight text-ink">
										{newest.title}
									</h3>
									{newest.excerpt ? (
										<p className="mt-4 text-base text-muted" style={{ lineHeight: 1.6 }}>
											{newest.excerpt}
										</p>
									) : null}
									<span className="mt-6 arrow">
										<ArrowIcon />
									</span>
								</div>
							</Link>

							{rest.length ? (
								<ul className="mt-24">
									{rest.map((post) => (
										<li key={post.slug.current}>
											<Link href={`/blog/${post.slug.current}`} className="post-row group">
												<span className="post-row-date label meta">{dayMonthYear(post.releaseDate)}</span>
												<h3 className="post-row-title text-lg lg:text-[22px] font-bold leading-snug tracking-tight text-ink">
													{post.title}
												</h3>
												<span className="relative overflow-hidden post-row-img media">
													{post.imagefrontpage?.url ? (
														<Image
															src={post.imagefrontpage.url}
															alt=""
															fill
															sizes="128px"
															className="object-cover"
														/>
													) : null}
												</span>
												<span className="post-row-arrow arrow">
													<ArrowIcon />
												</span>
											</Link>
										</li>
									))}
								</ul>
							) : null}
						</div>
					) : (
						<p className="mt-[72px] text-base text-muted">No articles yet.</p>
					)}
				</div>
			</div>
		</section>
	);
}
