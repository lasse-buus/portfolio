// /lib/sanity.js
import sanityClient from "@sanity/client";
import { sanityConfig } from "./sanityConfig";

// The production dataset is public, so reads need no token.
// Never add a token here: pages that import this can ship it to the browser.
const client = sanityClient({
	...sanityConfig,
	apiVersion: "2022-01-01",
	useCdn: false, // `false` if you want to ensure fresh data
});

export default client;
