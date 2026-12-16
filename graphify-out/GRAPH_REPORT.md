# Graph Report - developer-portfolio  (2026-12-16)

## Corpus Check
- 66 files · ~28,276 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .woff2 13, .css 13, .woff 10)

## Summary
- 364 nodes · 738 edges · 36 communities (17 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c59813c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ContainerBlock
- Section
- index.js
- cmsportfolio/package.json
- dependencies
- package.json
- ref_react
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
- ContainerBlock.js
- emailjs-com
- autoprefixer@^10.4.27
- @fortawesome/react-fontawesome@^0.2.0
- axios
- @fortawesome/free-regular-svg-icons@^6.3.0
- postcss@^8.5.8
- react-dom@^19.2.0
- @sanity/client
- react@^19.2.0
- @sendgrid/mail@^8.1.6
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
- `ContactPage()` --calls--> `ContainerBlock()`  [EXTRACTED]
  pages/contact.js → components/ContainerBlock.js

## Import Cycles
- None detected.

## Communities (36 total, 19 thin omitted)

### Community 0 - "ContainerBlock"
Cohesion: 0.09
Nodes (29): ContainerBlock(), Carousel(), Chevron(), pad(), MediaCard(), RATIOS, PageHeader(), ArrowIcon() (+21 more)

### Community 1 - "Section"
Cohesion: 0.19
Nodes (16): AboutEducation(), AboutExperience(), AboutWork(), Row(), AboutMeHeader(), facts, CodeStack(), groups (+8 more)

### Community 2 - "index.js"
Cohesion: 0.08
Nodes (44): ContactCta(), EmailTile(), SQUARES, Tile(), FavouritePosts(), builder, countWord(), FavouriteTrips() (+36 more)

### Community 3 - "cmsportfolio/package.json"
Cohesion: 0.08
Nodes (28): author, dependencies, prop-types@^15.7, react@18.3.1, react-dom@18.3.1, sanity@4.22.0, @sanity/vision@4.22.0, styled-components@^6.1.15 (+20 more)

### Community 4 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @fortawesome/fontawesome-svg-core@^6.3.0, @fortawesome/free-brands-svg-icons@^6.3.0, @fortawesome/free-solid-svg-icons@^6.3.0, next@16.1.6, react-icons@^4.3.1, react-photoswipe-gallery@^4.0.0, @sanity/block-content-to-react@^3.0.0 (+10 more)

### Community 5 - "package.json"
Cohesion: 0.14
Nodes (14): eslint-config-next@^16.0.1, @headlessui/react@^2.2.9, moment@^2.29.1, react-scroll@^1.8.6, devDependencies, cross-env@^10.0.0, name, private (+6 more)

### Community 6 - "ref_react"
Cohesion: 0.13
Nodes (10): ArrowButton, ArrowIcon(), Experience(), ExperienceCard(), FavouriteProjects(), defer(), Image(), isMobileConnection() (+2 more)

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

### Community 21 - "ContainerBlock.js"
Cohesion: 0.27
Nodes (9): Footer(), socials, GithubIcon(), MoonIcon(), NAV_ITEMS, Navbar(), SunIcon(), fetcher() (+1 more)

## Knowledge Gaps
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `ContainerBlock` to `Section`, `index.js`, `dependencies`, `package.json`, `ref_react`, `_app.js`, `ContainerBlock.js`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Should `ContainerBlock` be split into smaller, more focused modules?**
  _Cohesion score 0.09200603318250378 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `@sendgrid/mail@^8.1.6`, `sweetalert2`, `@tailwindcss/aspect-ratio@^0.4.0`, `package.json`, `_app.js`, `tailwindcss`, `clsx`, `emailjs-com`, `autoprefixer@^10.4.27`, `@fortawesome/react-fontawesome@^0.2.0`, `axios`, `@fortawesome/free-regular-svg-icons@^6.3.0`, `postcss@^8.5.8`, `react-dom@^19.2.0`, `@sanity/client`, `react@^19.2.0`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07924984875983061 - nodes in this community are weakly interconnected._
- **Should `cmsportfolio/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08374384236453201 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._