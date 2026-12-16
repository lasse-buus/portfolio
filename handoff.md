# Handoff: new front page sections for lassebuus.no

Written 16 December 2026. The design is approved. Nothing is built yet, and no code in this repo has been changed. The repo is public, so leave this file out of commits until the Sanity token below is revoked.

**Design:** https://claude.ai/artifact/NodtHbgG22RvpHeoTAun1t, page "New sections" (desktop and phone). The link is private to Lasse. This file has the measurements, code and data needed to build without opening it.

## What to build

Keep the menu, hero and ticker on the front page. Replace the five sections under them: What I do, Articles, Code, Trips, Get in touch. The goals were more white space and a different structure for each section, using parts that already exist in the hero (64px grid, green squares, framed photo).

Not designed: footer (keep as is), inner pages (keep as is), dark mode (see "Dark mode").

## Do these first

1. **Revoke the Sanity token.** An API token (`sk…`) is hardcoded in `lib/sanity.js`. Anyone can read it: it is in the site's JavaScript and in the public GitHub repo. It is also in git history, so deleting the line is not enough. What the token is allowed to do was not checked.
   - Revoke it in Sanity's project settings under API.
   - Try the client with no `token` at all. `pages/trips.js` and `pages/projects.js` already read this dataset without one. If a token turns out to be needed, use a read-only one in a server-only env var (no `NEXT_PUBLIC_` prefix).
   - It reaches the browser because components call `imageUrlBuilder(client)`. In `FavouriteTrips.js` and `pages/trips.js`, use `imageUrlBuilder({ projectId: "vn88o3gc", dataset: "production" })`, as `pages/projects.js` does. Then check every other file that imports `@lib/sanity`.
2. **Choose the font.** The live site shows the system font, not Satoshi: the Fontshare `@import` in `styles/fonts.css` is missing from the built CSS (the JetBrains Mono one survives). The approved design was also drawn with the system font (San Francisco on a Mac). Fixing Satoshi will change the look of the hero Lasse wants to keep, so ask him first. If he wants Satoshi, self-host it with `next/font/local`. If not, remove it from `tailwind.config.js` and `globals.css`.
3. **Work on a branch**, for example `redesign/sections`.

## Project facts

- Next.js 16 with the Pages Router, React 19, plain JavaScript, Tailwind **2** in JIT mode.
- Tailwind 2 needs the `transform` class for translate and rotate, and aspect ratios use the plugin (`aspect-w-16 aspect-h-9`).
- Tokens are CSS variables in `styles/globals.css`, mapped in `tailwind.config.js` (`page`, `ink`, `muted`, `line`, `brand`…).
- Reuse: `.frame`, `.rule`, `.cross`, `.blueprint`, `.label`, `.btn`, `.arrow`, `.media`, `shadow-card`.
- `components/grid/Section.js` and `MediaCard.js` are used by inner pages. Leave them alone and add new components beside them.

## Shared rules

| | Desktop | Phone |
|---|---|---|
| Space above and below each section | 160px | 96px |
| Side margin inside the frame | content is 1152px wide (18 cells of 64px), centred | 20px |
| Section heading | 52px, bold, line-height 1.06, letter-spacing -0.03em | 36px |
| Space from heading to content | 72px | 72px |

- Every section keeps the full-width rule and corner crosshairs: `<section class="rule"><div class="frame cross">`. The old `[ 01 / 05 ]` header bar goes away, along with the `index` and `total` props.
- Each section opens with a small mono label, `[ WHAT I DO ]`, in ink, then the heading 20px below.
- Small mono labels use `#6b746f` instead of `--faint` (`#98a09b`), which is too pale to read at 11px. The hero keeps its own colours.
- The sketch switches to the phone layout at 860px. Use Tailwind's `lg` (1024px) for the desktop layouts.
- Decorative squares only show when the full 1240px frame fits, so use `xl`.

Suggested helpers:

```css
/* styles/globals.css, inside @layer components */
.inner { position: relative; width: 1152px; max-width: calc(100% - 40px); margin: 0 auto; }
.grid-18 { display: grid; grid-template-columns: repeat(18, minmax(0, 1fr)); }
```

```jsx
// components/grid/SectionIntro.js
export default function SectionIntro({ label, title, action }) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-6">
			<div>
				<p className="mb-5 label" style={{ color: "var(--ink)" }}>[ {label} ]</p>
				<h2 className="text-4xl font-bold lg:text-[52px] text-ink" style={{ lineHeight: 1.06, letterSpacing: "-0.03em" }}>
					{title}
				</h2>
			</div>
			{action}
		</div>
	);
}
```

**Grid bug to fix:** the hero's squares and tiles sit 32px to the side of the grid lines. In `.blueprint`, change `background-position: center top` to `calc(50% + 32px) top`. The design assumes this fix. `PageHeader` uses the same class, so inner pages shift by half a cell too.

## 1. What I do (`Services.js`)

Heading: "From the first frame to production code"

- 18-column grid. Heading in columns 1–7, list in columns 9–18.
- Three rows, 64px apart. Each row is a drawing (320px wide) and text, with 32px between them, centred vertically.
- Title 22px bold, text 16px with line-height 1.6 in `muted`.
- Phone: heading, then drawing above text for each service.

| Title | Text |
|---|---|
| UI/UX design | Flows, design systems and finished screens in Figma, for any platform. |
| Web development | Websites that load fast and are easy to keep up to date, in Next.js, Sanity or WordPress. |
| Application development | Web apps and tools, designed, built and documented. |

The drawings replace the icons in `public/services`:

```jsx
const Art = ({ children }) => (
	<svg aria-hidden="true" viewBox="0 0 321 193" fill="none" className="block w-full h-auto">
		<path d="M0 .5H321M0 64.5H321M0 128.5H321M0 192.5H321M.5 0V193M64.5 0V193M128.5 0V193M192.5 0V193M256.5 0V193M320.5 0V193" stroke="#e9ebe7" />
		{children}
	</svg>
);

export const DesignArt = () => (
	<Art>
		<rect x="64.5" y="64.5" width="128" height="64" fill="#e7ecea" stroke="#133e34" />
		<rect x="193" y="1" width="63" height="63" fill="#f1f3f2" />
		{[[64, 64], [64, 128], [192, 64], [192, 128]].map(([x, y]) => (
			<rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="8" height="8" fill="#fff" stroke="#133e34" />
		))}
		<path d="M208 140l7 24 5-10 10-5z" fill="#133e34" />
	</Art>
);

export const WebArt = () => (
	<Art>
		<rect x="64.5" y="32.5" width="192" height="128" rx="4" fill="#fff" stroke="#133e34" />
		<path d="M64.5 52.5H256.5" stroke="#133e34" />
		<circle cx="76" cy="42.5" r="2.5" fill="#133e34" />
		<circle cx="85" cy="42.5" r="2.5" fill="#a9bcb6" />
		<circle cx="94" cy="42.5" r="2.5" fill="#a9bcb6" />
		<path d="M80 74H168M80 88H144" stroke="#133e34" strokeWidth="6" />
		<path d="M80 108H160M80 118H152" stroke="#c9d3cf" strokeWidth="3" />
		<rect x="193" y="65" width="63" height="63" fill="#133e34" />
	</Art>
);

export const AppArt = () => (
	<Art>
		<rect x="32.5" y="32.5" width="192" height="128" rx="4" fill="#fff" stroke="#133e34" />
		<path d="M80.5 32.5V160.5" stroke="#133e34" />
		<path d="M44 50H68M44 64H62M44 78H66" stroke="#a9bcb6" strokeWidth="3" />
		<rect x="96" y="48" width="48" height="36" fill="#e7ecea" />
		<rect x="152" y="48" width="48" height="36" fill="#e7ecea" />
		<path d="M96 104H200M96 118H176" stroke="#c9d3cf" strokeWidth="3" />
		<rect x="204.5" y="64.5" width="64" height="112" rx="8" fill="#133e34" stroke="#133e34" />
		<path d="M218 84H255M218 96H244" stroke="#fff" strokeWidth="3" />
		<rect x="218" y="146" width="37" height="14" rx="7" fill="#fff" />
	</Art>
);
```

## 2. Articles (`FavouritePosts.js`)

Heading: "Notes on design and code". Action: pill button "All articles" to `/blog`.

- **Newest post:** cover in columns 1–11 (16:9, 6px radius, 1px line), text in columns 13–18, aligned to the bottom of the cover. Date label, title 30px bold, intro 16px, round arrow. 96px of space below.
- **Other posts:** rows with a line on top and 28px padding. Columns `3fr 11fr 128px 32px` with a 32px gap: date, title (22px bold), image (128×72, 4px radius), arrow.
- The whole row or card is the link. The arrow turns on hover, as it does today.
- Phone: cover above text. Rows show the date, then title and a 96×64 image. No arrow on the rows.
- The "Finished" and "Focused" labels are removed.

Data: add `releaseDate` to `postsQuery` in `pages/index.js`. Dates look like `28 Oct 2026`.

The intro has no field in Sanity. The design uses "What Kantet does, how the site is built, and why I made it the way I did." Best option: add an optional `excerpt` text field to `cmsportfolio/schemas/posts.js`, and hide the paragraph when it is empty.

## 3. Code (`LatestCode.js`)

Heading: "What I've pushed lately". Action: pill button "GitHub", with icon, to the profile.

A 12-week chart, one column per week, with the current week last:

- 18-column grid. Repo name in columns 1–6, weeks in columns 7–18. Rows are 64px high with a line under each.
- Name in JetBrains Mono 16px, with the language as a label under it.
- One square per repo, in the week of its last push, with the date inside (`9 Dec`, mono 11px).
- Month labels sit above the week that contains the 1st of that month. The first column is always labelled.
- Vertical lines between the weeks. The whole row links to the repo.
- Phone: hide the weeks and month labels. Show the name on the left and the square on the right.

Square colours, newest push first. Repos pushed on the same day share a colour:

| Background | Text |
|---|---|
| `#133e34` | white |
| `#3d6157` | white |
| `#a9bcb6` | ink |
| `#c4d0cb` | ink |
| `#e0e7e4` | ink |

Work out the week in `getStaticProps` and pass it as a prop. Calculating it while rendering can give different results on the server and in the browser.

```js
const WEEK = 7 * 24 * 60 * 60 * 1000;
const monday = (d) => {
	const day = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
	day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
	return day.getTime();
};

// 1 = eleven weeks ago, 12 = this week. Older pushes stay in column 1.
export const weekColumn = (pushedAt, now = new Date()) =>
	Math.min(12, Math.max(1, 12 - Math.round((monday(now) - monday(new Date(pushedAt))) / WEEK)));

// On the 18-column grid: gridColumnStart = 6 + weekColumn(...)
```

Repos not pushed for over 12 weeks end up in the first column. Show their real date there so the chart stays honest.

Tools: 112px below the chart, in one centred, wrapping row (max 832px wide, gaps 24px and 40px). Icon 18px in ink, name 17px medium. Same ten tools as today, without the box and the "Designed and built with" line.

## 4. Trips (`FavouriteTrips.js`)

Heading: "Away from the desk". Text: "109 photos from nine trips since 2020." Button: "All trips" to `/trips`.

- The `.blueprint` background starts 32px below the top of the section, so its lines meet the cards.
- 18-column grid with 64px rows. Cards snap to the grid:

| Item | Columns (`grid-column`) | Rows (`grid-row`) |
|---|---|---|
| Heading, text, button | `1 / 9` | `1 / 5` |
| Card 1 (Tromsø) | `11 / 16` | `1 / 8` |
| Card 2 (Summer '23) | `1 / 6` | `6 / 13` |
| Card 3 (Krakow) | `7 / 11` | `10 / 16` |
| Card 4 (Berlin) | `13 / 18` | `9 / 16` |

- Cards copy the hero photo frame: white, 1px line, 6px radius, 8px padding, soft shadow. Caption: `↳ KRAKOW` on the left, `OCT 2022` on the right. The image fills the rest with `object-cover`.
- On hover a card lifts 6px. Switch that off for `prefers-reduced-motion`.
- Squares, as (column, row) counted from the centre line and the top of the grid, like `cellStyle` in `Hero.js`: brand `(-4,7)`; `#e7ecea` at `(0,3)`, `(-3,8)`, `(8,7)`; `#f3f5f4` at `(6,0)`, `(-9,13)`.
- Phone: two columns of cards, 280px high with a 16px gap, under the heading.

Data:

- **Counts:** fetch them, don't hardcode them. `*[_type == "gallery"]{ "n": count(images), releaseDate }` gives the number of trips, the photo total and the first year.
- **Which trips:** the design uses four picked trips. The current query returns the newest three, and the newest four would swap Tromsø for Lollapalooza. Either pick by slug (check the slugs in Sanity) or add a "Show on front page" field to the schema.

## 5. Get in touch (`ContactCta.js`)

Heading: "Let's build something together."

- Full-width brand green (`#133e34`) with white text. This section has no crosshairs.
- Same centred layout as the hero: label (`#cfe0d9`), heading at 88px (46px on phone, line-height 1, letter-spacing -0.045em, max 900px wide), button 48px below. 128px of space above and below.
- Button: white pill, 52px high, "Send a message", to `/contact`.
- Grid lines `#23493f`, frame sides `#2c5449`.
- Squares: `#9ee0bf` at `(-9,2)`; `#1d4a3f` at `(-8,3)`, `(8,1)`, `(7,5)`; `#1b473c` at `(-8,6)`.
- Three tiles, 96px below the button, 769px wide in total, 126px high, with `#3a6357` lines: Email, LinkedIn, GitHub. They stack on phone.
- The email tile is a `<button>` that copies the address. Its label reads "Email, click to copy" and changes to "Copied" for 2 seconds. Announce the change with `aria-live="polite"`, and fall back to `mailto:` if copying fails. The copy action was not tested in the sketch.
- Use `userData` in `constants/data.js` for the address and links.

## Dark mode

The site has a dark mode, but these sections were only designed in light. Use the existing tokens for text, lines and backgrounds. The hardcoded tints above (drawings, squares, code chart) need dark versions, so add them as CSS variables. Show Lasse the result before merging.

## Check before merging

- [ ] The old Sanity token is revoked, and no `sk…` string is in the built JavaScript (search `.next/static` after `npm run build`)
- [ ] Hero looks the same as before, apart from the grid fix and any font decision
- [ ] Squares, tiles and trip cards sit exactly on the grid lines at 1280px and 1440px
- [ ] No sideways scrolling at 390px, 768px, 1024px and 1440px
- [ ] Only one `h1` on the page
- [ ] Everything can be reached with the keyboard and shows focus
- [ ] Light and dark both checked
- [ ] Empty states still work when there are no repos, posts or trips
- [ ] Inner pages still look right

## Questions for Lasse

1. System font or Satoshi?
2. Which four trips go on the front page: hand-picked or the newest?
3. Add an `excerpt` field for articles?
4. The headings and service texts above were written for the sketch. Are they final?
