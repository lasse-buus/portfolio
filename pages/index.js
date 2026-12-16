import ContainerBlock from "../components/ContainerBlock";
import FavouritePosts from "../components/frontpage/FavouritePosts";
import FavouriteTrips from "../components/frontpage/FavouriteTrips";
import LatestCode from "../components/frontpage/LatestCode";
import Hero from "../components/frontpage/Hero";
import Services from "@components/frontpage/Services";
import ContactCta from "@components/frontpage/ContactCta";
import getLatestRepos from "@lib/getLatestRepos";
import { layoutRepos, monthLabels } from "@lib/pushChart";
import userData from "@constants/data";
import client from "@lib/sanity";

export default function Home({ hero, repositories, months, posts, trips }) {
	return (
		<ContainerBlock
			bleed
			title="Lasse Buus - Developer, Designer"
			description="Lasse Buus Nielsen — frontend developer and UX/UI designer based in Oslo, Norway."
		>
			<Hero hero={hero} />
			<Services />
			<FavouritePosts posts={posts} />
			<LatestCode repositories={repositories} months={months} />
			<FavouriteTrips trips={trips} />
			<ContactCta />
		</ContainerBlock>
	);
}

// Only fetch the fields the front page renders — keeps the page data small
const heroQuery = `*[_type == "hero"][0]{
	title,
	subtitle,
	imagecaption,
	"image": { "url": image.asset->url }
}`;

// The newest post as a feature, then three rows
const postsQuery = `*[_type == "posts"] | order(releaseDate desc)[0...4]{
	title,
	slug,
	releaseDate,
	excerpt,
	"imagefrontpage": { "url": imagefrontpage.asset->url }
}`;

const tripsQuery = `*[_type == "gallery"] | order(releaseDate desc)[0...4]{
	title,
	slug,
	releaseDate,
	"images": images[0...1]
}`;

// Every trip, for "109 photos from nine trips since 2020"
const tripStatsQuery = `*[_type == "gallery"]{ "n": count(images), releaseDate }`;

const pickRepo = ({ id, name, html_url, pushed_at, language }) => ({
	id,
	name,
	html_url,
	pushed_at,
	language: language ?? null,
});

const summariseTrips = (all = []) => {
	const years = all.map((t) => Number(t.releaseDate?.slice(0, 4))).filter(Boolean);
	return {
		trips: all.length,
		photos: all.reduce((sum, t) => sum + (t.n || 0), 0),
		since: years.length ? Math.min(...years) : null,
	};
};

export async function getStaticProps() {
	const now = new Date();
	const [heroData, postsData, tripsData, tripStats, repos] = await Promise.all([
		client.fetch(heroQuery),
		client.fetch(postsQuery),
		client.fetch(tripsQuery),
		client.fetch(tripStatsQuery),
		getLatestRepos(userData, process.env.GITHUB_AUTH_TOKEN),
	]);

	return {
		props: {
			hero: { heroData },
			posts: { postsData },
			trips: { tripsData, stats: summariseTrips(tripStats) },
			repositories: layoutRepos((repos || []).map(pickRepo), now),
			months: monthLabels(now),
		},
		revalidate: 60,
	};
}
