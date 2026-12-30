# Graph Report - developer-portfolio  (2026-12-30)

## Corpus Check
- 66 files · ~28,291 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .woff2 13, .css 13, .woff 10)

## Summary
- 370 nodes · 744 edges · 35 communities (17 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6338623b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContainerBlock
- ref_react
- index.js
- cmsportfolio/package.json
- dependencies
- package.json
- next
- startSwarm
- paths
- _app.js
- schema.js
- Handoff: new front page sections for lassebuus.no
- tailwindcss
- clsx
- overrides
- scripts
- spotify.js
- engines
- README.md
- tsconfig.json
- ContactCta.js
- @fortawesome/fontawesome-svg-core@^6.3.0
- @headlessui/react@^2.2.9
- axios
- moment@^2.29.1
- react-photoswipe-gallery
- react-dom@^19.2.0
- react-scroll@^1.8.6
- swr
- sweetalert2
- @tailwindcss/aspect-ratio@^0.4.0

## God Nodes (most connected - your core abstractions)
1. `ContainerBlock()` - 23 edges
2. `next` - 22 edges
3. `startSwarm()` - 20 edges
4. `PageHeader()` - 18 edges
5. `Section()` - 17 edges
6. `Handoff: new front page sections for lassebuus.no` - 13 edges
7. `buildText()` - 12 edges
8. `userData` - 12 edges
9. `drag()` - 10 edges
10. `run()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Shared rules` --references--> `PageHeader()`  [INFERRED]
  handoff.md → components/grid/PageHeader.js
- `4. Trips (`FavouriteTrips.js`)` --references--> `cellStyle()`  [INFERRED]
  handoff.md → components/grid/cells.js
- `3. Code (`LatestCode.js`)` --references--> `getStaticProps()`  [INFERRED]
  handoff.md → pages/index.js
- `About()` --calls--> `ContainerBlock()`  [EXTRACTED]
  pages/about.js → components/ContainerBlock.js
- `experience()` --calls--> `ContainerBlock()`  [EXTRACTED]
  pages/experience.js → components/ContainerBlock.js

## Import Cycles
- None detected.

## Communities (35 total, 18 thin omitted)

### Community 0 - "ContainerBlock"
Cohesion: 0.11
Nodes (29): Contact(), details, ContainerBlock(), MediaCard(), RATIOS, PageHeader(), ArrowIcon(), pad() (+21 more)

### Community 1 - "ref_react"
Cohesion: 0.12
Nodes (24): AboutEducation(), AboutExperience(), AboutWork(), Row(), AboutMeHeader(), facts, CodeStack(), groups (+16 more)

### Community 2 - "index.js"
Cohesion: 0.11
Nodes (34): FavouritePosts(), builder, countWord(), FavouriteTrips(), NUMBERS, SLOTS, SQUARES, TripCard() (+26 more)

### Community 3 - "cmsportfolio/package.json"
Cohesion: 0.07
Nodes (34): author, dependencies, prop-types@^15.7, react@^19.3.1, react-dom@^19.3.1, sanity@^6.28.2, @sanity/vision@^6.28.2, styled-components@^6.1.15 (+26 more)

### Community 4 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, emailjs-com@^3.2.0, eslint-config-next@^16.0.1, @fortawesome/free-brands-svg-icons@^6.3.0, @fortawesome/free-regular-svg-icons@^6.3.0, @fortawesome/free-solid-svg-icons@^6.3.0, @fortawesome/react-fontawesome@^0.2.0, next@^16.5.3 (+12 more)

### Community 5 - "package.json"
Cohesion: 0.12
Nodes (16): autoprefixer@^10.4.27, postcss@^8.5.8, react@^19.2.0, react-icons@^4.3.1, @sanity/client@^2.21.7, devDependencies, cross-env@^10.0.0, react (+8 more)

### Community 6 - "next"
Cohesion: 0.15
Nodes (11): ArrowButton, ArrowIcon(), FavouriteProjects(), Carousel(), Chevron(), pad(), defer(), Image() (+3 more)

### Community 7 - "startSwarm"
Cohesion: 0.16
Nodes (31): alpha(), clamp(), collectTasks(), CREW, easeInOut(), easeOut(), hasOwnText(), hasPaint() (+23 more)

### Community 8 - "paths"
Cohesion: 0.17
Nodes (11): compilerOptions, baseUrl, paths, @components/*, @constants/*, @data/*, @hooks/*, @layouts/* (+3 more)

### Community 9 - "_app.js"
Cohesion: 0.17
Nodes (9): next-themes@^0.4.6, photoswipe@^5.4.4, @vercel/analytics@^1.3.2, @vercel/speed-insights@^1.2.0, satoshi, next-themes, photoswipe, @vercel/analytics (+1 more)

### Community 11 - "Handoff: new front page sections for lassebuus.no"
Cohesion: 0.14
Nodes (13): 1. What I do (`Services.js`), 2. Articles (`FavouritePosts.js`), 3. Code (`LatestCode.js`), 4. Trips (`FavouriteTrips.js`), 5. Get in touch (`ContactCta.js`), Check before merging, Dark mode, Do these first (+5 more)

### Community 12 - "tailwindcss"
Cohesion: 0.40
Nodes (4): tailwindcss@^2.2.7, tailwindcss, colors, olivePalette

### Community 14 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, @headlessui/react, next-themes, @vercel/analytics

### Community 15 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, start

### Community 16 - "spotify.js"
Cohesion: 0.83
Nodes (3): getAccessToken(), handler(), notPlaying()

### Community 17 - "engines"
Cohesion: 0.67
Nodes (3): engines, node, npm

### Community 21 - "ContactCta.js"
Cohesion: 0.25
Nodes (10): ContactCta(), EmailTile(), SQUARES, Tile(), Hero(), OsloClock(), CELL, cellStyle() (+2 more)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ContainerBlock`, `ref_react`, `index.js`, `dependencies`, `package.json`, `_app.js`, `ContactCta.js`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `ContainerBlock` be split into smaller, more focused modules?**
  _Cohesion score 0.10714285714285714 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `sweetalert2`, `@tailwindcss/aspect-ratio@^0.4.0`, `package.json`, `_app.js`, `tailwindcss`, `clsx`, `@fortawesome/fontawesome-svg-core@^6.3.0`, `@headlessui/react@^2.2.9`, `axios`, `moment@^2.29.1`, `react-photoswipe-gallery`, `react-dom@^19.2.0`, `react-scroll@^1.8.6`, `swr`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.11587301587301588 - nodes in this community are weakly interconnected._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10570824524312897 - nodes in this community are weakly interconnected._
- **Should `cmsportfolio/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06722689075630252 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._