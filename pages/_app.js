import "../styles/globals.css";
import "photoswipe/dist/photoswipe.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";

const satoshi = localFont({
	src: "../styles/fonts/Satoshi-Variable.woff2",
	weight: "300 900",
	display: "swap",
});

function MyApp({ Component, pageProps }) {
	return (
		<ThemeProvider attribute="class" defaultTheme="light">
			<style jsx global>{`
				:root {
					--font-satoshi: ${satoshi.style.fontFamily};
				}
			`}</style>
				<Component {...pageProps} />
			<Analytics />
			<SpeedInsights />
		</ThemeProvider>
	);
}

export default MyApp;
