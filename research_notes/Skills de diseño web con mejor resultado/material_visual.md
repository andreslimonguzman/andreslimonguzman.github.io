# Raw visual material for great web pages: imagery, device mockups, type, colour, references

## Which skills or sources provide the material that separates auday.ai from a generic page?

### Takeaway
No single skill found supplies the auday.ai look. Its look comes from finished assets (photos of people, phone and watch cut-outs with real UI, a good serif), not from layout rules. The best available kit is a combination: app-preview-craft or Apple bezels for devices, taste-skill's photo library plus Pexels for photography, brand-identity-skill for type and colour, and a DESIGN.md library for direction.

### Cited Findings

**What auday.ai is made of (page and CSS inspected, screenshots seen)**
- Devices are pre-made image files with real UI inside: `apple-watch-series11-slate.webp`, `watch-wrist.webp`, `phone-hand-iphone17pro.webp`, `screens/en/*.webp`. [auday.ai](https://auday.ai)
- Photography is dark, low-key scenes of people (couple in a cafe, man on a night train), plus `life/*.mp4` clips. Images are darkened on the side where text sits. [auday.ai](https://auday.ai)
- Fonts are free ones: Cormorant Garamond Italic (editorial serif), DM Sans, and Yellowtail for the wordmark, all self-hosted WOFF2. [auday.ai](https://auday.ai)
- Small dithered objects (leaf, paper boat, stones) serve as card art; the palette is near-black, cream and muted lavender. [auday.ai](https://auday.ai)

**Ranked shortlist: device mockups**

| Rank | Skill | Verdict | Best use | Borrow | Avoid |
|---|---|---|---|---|---|
| 1 | app-preview-craft | Most auday-like phone renders seen | Tilted phone or laptop stills | "Noir", "Studio", "Flat lay" scenes | "Levitate" and "Pedestal" colours; neon sample UI. No watch |
| 2 | app-store-screenshots (Apple bezels) | Most photoreal straight-on phone and watch | Front-view devices | The PNG frames | Its store layouts; tilting or shading the bezels (Apple rules) |
| 3 | open-design `mockup-device-3d` | Lightest option on paper; not seen | A phone in pure CSS | That one folder | Cloning the 3.6 GB repo |

- app-preview-craft renders GLB models in seven themes; its gallery was seen, and Noir, Studio, Line-up and Flat lay look realistic. It ships iPhone 17 Pro, 17 Pro Max, 12 Pro, Galaxy S21 Ultra and MacBook Pro models, and no watch. [Repo](https://github.com/imshaikot/app-preview-craft-skill)
- app-store-screenshots ships Apple bezel PNGs with transparent screens: iPhone 1470x3000, Watch Ultra 600x960, Mac 3540x2300 (seen, photoreal, front view only). [Repo](https://github.com/ParthJadhav/app-store-screenshots)
- open-design's `mockup-device-3d` builds iPhone and MacBook in CSS only, in one HTML file (not seen rendered). [Repo](https://github.com/nexu-io/open-design)
- unfold-duo is a dependency-free web component for a folding iPhone Duo; its still was seen and is clean and convincing, but it covers only that device. [Repo](https://github.com/tolimarchuk/unfold-duo)
- Reference only: product-showcase-skills has a very realistic hero (seen) but depends on macOS and the commercial Rotato app. [Repo](https://github.com/RitvikJoshi97/product-showcase-skills)
- oil-showcase cards are tasteful, with a serif on warm cream (seen). [Repo](https://github.com/oil-oil/oil-showcase)
- Avoid for style: mockup-studio uses saturated purple and Poppins (seen). [Repo](https://github.com/Marwanenoudouar10/mockup-studio)

**Ranked shortlist: imagery**

| Rank | Skill or source | Verdict | Best use | Borrow | Avoid |
|---|---|---|---|---|---|
| 1 | taste-skill photo library | Best bundled, offline, licence-tracked photos | Interiors, objects, landscapes | CC0 WebPs, `image-direction` rules, dither objects | Its loud demos; the Stop hook; its low-rated photos |
| 2 | Pexels (no skill needed) | Fills the human-scene gap | Cinematic people scenes | Manually chosen photos | Unselected search results |
| 3 | image-scout | Keyless search with licence checks; output not seen | Objects, places, history | Licence and size verification | Bulk use |
| Paid | banana-claude, gpt-image-2 (garden-skills) | Only route to exact custom scenes; web output not seen | A matched set in one grade | Prompt structure | Unapproved paid calls |

- taste-skill catalogues 570 photos: 296 from Commons (CC0 or public domain) and 274 under the Unsplash licence. It bundles 537 WebP files, 66.5 MB, 1200 to 2400 px wide. [photos.json](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/assets/photos/photos.json)
- The library deliberately excludes faces, whole figures, vehicles, landmarks and logos, so it cannot supply auday's human scenes. By its own rating only 64 photos score 8 or 9. [Repo](https://github.com/Leonxlnx/taste-skill)
- Seen: some are moody and usable (barber's hands, dark bedroom, dark sauna); others are ordinary or loud (a red and yellow facade). Its kettle product render is good. [Repo](https://github.com/Leonxlnx/taste-skill)
- Its image rules are worth copying: one photo leads, type sits in a quiet area, no flat veil, one light and grade across a set, a separate phone crop. [Repo](https://github.com/Leonxlnx/taste-skill)
- Conflict with the target look: its mockup guide bans 3D device renders and allows only thin or no frames. [mockups.md](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/references/mockups.md)
- Of its launch demos, Haus August (dark Alpine interiors, cream, brown) is closest to the target taste; Late Rally (saturated blue and orange) is far from it (both seen). [Repo](https://github.com/Leonxlnx/taste-skill)
- imagegen-skills contains prompts only and needs an agent that can generate images; the repo has no example output. [Repo](https://github.com/Leonxlnx/imagegen-skills)
- garden-skills' gpt-image-2 has 80+ templates, including lifestyle product and premium studio product. Without a key or a host image tool it only writes prompts. [Repo](https://github.com/ConardLi/garden-skills)

**Ranked shortlist: real-design references**

| Rank | Skill | Verdict | Best use | Borrow | Avoid |
|---|---|---|---|---|---|
| 1 | awesome-design-md | Strong for colour, type and spacing; contains no imagery | Choosing a direction | Claude, Ferrari, Linear, Apple files | Copying a brand outright |
| 2 | awesome-design-html | Lets you see those directions before choosing | Visual picker | Its thumbnails | Its crude product drawings (Tesla, Apple) |
| 3 | designtaste | Measures real sites; the best idea, less proven | Turning a liked site into rules | Site measurement, nature palettes | Its account-gated MCP |

- awesome-design-md has 134 DESIGN.md files and no images or SKILL.md. [Repo](https://github.com/VoltAgent/awesome-design-md)
- Its Apple file itself describes a "photography-first interface", which shows that the reference depends on photos it does not supply. [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md)
- awesome-design-html has about 118 rendered demos. Seen: Claude, Ferrari and Linear are good; Tesla uses a crude CSS car and Apple a flat gradient phone. [Repo](https://github.com/yzfly/awesome-design-html)
- designtaste offers a gallery of 274+ sites and says it never copies logos, copy, photos or unlicensed fonts. Only a collage was seen. [Repo](https://github.com/ethanplusai/designtaste)
- awesome-design-for-agents lists 818 inspirations with breakdowns, useful for motion (GIFs not seen). [Repo](https://github.com/SpaceZephyr/awesome-design-for-agents)
- design-md-skill is a thin index over the VoltAgent library, so it is redundant if that is installed. [Repo](https://github.com/arumwu/design-md-skill)

**Ranked shortlist: typography and colour**

| Rank | Skill | Verdict | Best use | Borrow | Avoid |
|---|---|---|---|---|---|
| 1 | brand-identity-skill | Best type and colour evidence seen | Type pair and palette per project | Font pairs, licence and contrast checks | Logo or PDF output when only a page is needed |
| 2 | artistic-color-palettes | Good source of non-default palettes | Muted palette from art | Wada plates, paintings | Loud plates such as its orange example |
| 3 | color-expert | Knowledge only | Colour reasoning | Its references | Expecting visual output |

- brand-identity-skill's Fernhill Books board (seen) is refined and muted. It covers logo, type, palette, font licences and contrast. [Repo](https://github.com/fatihaydost/brand-identity-skill)
- artistic-color-palettes turns 348 Wada plates and public-domain paintings into OKLCH tokens. Its before/after (seen) replaces default purple with orange and dark olive. [Repo](https://github.com/youssef4laa/artistic-color-palettes)
- color-expert is a colour-science reference set. [Repo](https://github.com/meodai/skill.color-expert)

### Inferences
- Priority by likely effect: human photography in one grade, then devices with real UI, then serif plus quiet sans, then palette.
- auday's typography is free to reproduce. The hard gaps are the people photography and the watch.
- The skill should load material by task: devices for apps, photos for places and services, type and colour always.
- Rankings are my judgement from the images seen, not a measured test.

### Gaps
- No skill was run, so results inside a user's own page are untested.
- Not seen: open-design's mockup, devices.css, awesome-design-for-agents GIFs, inspiration-skills, imagegen-skills, web results from banana-claude and garden-skills. For banana-claude only a cartoon-style cover was seen.
- No skill with a tilted, realistic watch was found. A CC Attribution Apple Watch Ultra 2 model appeared in search results on [Sketchfab](https://sketchfab.com/3d-models/apple-watch-ultra-2-f33263c457664b43909200c5ed5e6fa2), but the host was blocked, so licence, download and quality are unconfirmed.

## Which work inside a single self-contained HTML page without paid services? Which need an API key or cost money?

### Takeaway
Everything needed for an auday-like page can be embedded free: pre-rendered device stills, bezel PNGs, bundled CC0 photos and open fonts. Costs arise only with AI image generation and Rotato. Pexels and Unsplash APIs need free keys.

### Cited Findings

| Tool | Single HTML | Key or cost |
|---|---|---|
| app-preview-craft | Yes, embed the rendered still | None; needs Node 20+, Chrome with WebGL, ffmpeg for video |
| Apple bezels | Yes, embed PNG | None; Apple licence limits |
| open-design mockup | Yes, by design | None |
| taste-skill photos | Yes for bundled Commons WebPs; Unsplash set loads from the network | None; Node 22+ and Chrome for scripts |
| awesome-design-md, colour and type skills | Yes, they guide the CSS | None |
| image-scout | Yes, embed the download | None; Node 22 |
| Pexels | Yes, embed the download | Free key for API; none for manual download |
| designtaste MCP | Guidance only | README is inconsistent: "free account" and "zero-auth" |
| banana-claude | Yes, embed the result | Paid Gemini key |
| garden-skills gpt-image-2 | Yes, embed the result | Paid OpenAI-compatible key, or a host image tool |
| product-showcase-skills | Yes, embed PNG | Commercial Rotato app, macOS |

- app-preview-craft's `doctor.mjs --fix` installs about 95 MB of npm packages. [Repo](https://github.com/imshaikot/app-preview-craft-skill)
- taste-skill's Unsplash-licensed photos are served through picsum.photos, so they must be downloaded before embedding. [Repo](https://github.com/Leonxlnx/taste-skill)
- awesome-design-html is not strictly self-contained: 118 of its asset files reference Google Fonts or a CDN. [Repo](https://github.com/yzfly/awesome-design-html)
- banana-claude requires a billing-enabled Gemini key and asks for approval per paid call. [Repo](https://github.com/AgriciDaniel/banana-claude)
- Gemini image models have no free tier. Approximate price per image: Nano Banana 2.1 $0.034 (1K), $0.050 (2K), $0.113 (4K); Pro $0.134 (1K/2K), $0.24 (4K). Read from a search summary, not the page. [Google pricing](https://ai.google.dev/gemini-api/docs/pricing)
- garden-skills' local mode needs `OPENAI_API_KEY` and `ENABLE_GARDEN_IMAGEGEN`. [SKILL.md](https://github.com/ConardLi/garden-skills/blob/main/skills/gpt-image-2/SKILL.md)

### Inferences
- Pre-render devices to WebP instead of shipping live 3D. The smallest iPhone model is 462 KB but would also need three.js inlined; the best one is 8.7 MB.
- Base64 adds about a third to file size, so a page should carry few large photos.

### Gaps
- Final page weights were not measured.
- The OpenAI image price was not checked.

## For photo sources: resolution, licence, and is automated download actually allowed?

### Takeaway
For automated, embeddable use, the cleanest sources are the Art Institute of Chicago and CC0 items from the Met and Commons, at low rates. Pexels is the best fit for human scenes. The Unsplash API is a poor fit because it requires hotlinking. Most official policy pages were blocked here, so confirm terms before building automation.

### Cited Findings

| Source | Resolution | Licence | Automated download |
|---|---|---|---|
| Wikimedia Commons | Varies by file, originals available | Per file | Allowed at low rate |
| Openverse | Varies | Per item, must be verified | API yes; scraping no |
| Unsplash | Not confirmed | Unsplash License | API only, with hotlinking |
| Pexels | Not confirmed | Free commercial, no attribution under licence | API with free key |
| NASA | Not confirmed | Generally not copyrighted in the US | Not confirmed |
| Art Institute of Chicago | Not confirmed | CC0 for open access images | Yes, no key |
| The Met | Not confirmed | CC0 only where flagged | Yes, no key |
| taste-skill bundle | 1200, 1800, 2400 px | CC0, public domain, Unsplash | Already in the repo |

- Wikimedia: media downloads limited to 2 concurrent and 25 Mbps, with a User-Agent that includes contact details. This comes from a draft policy about 20 months old. [Draft robot policy](https://wikitech.wikimedia.org/wiki/User:GLavagetto_(WMF)/Robot_policy_update_draft)
- Wikimedia API limits introduced in 2026 allow 200 requests per minute for a compliant unauthenticated User-Agent and may change. [Rate limits](https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits)
- Openverse forbids scraping its catalogue and evading limits. [Terms](https://docs.openverse.org/terms_of_service.html)
- Openverse's default anonymous limits are 5 requests per hour in burst and 100 per day, with 10 searches per day; registered use is 100 per minute and 10,000 per day. The live service may differ. [Source settings](https://raw.githubusercontent.com/WordPress/openverse/main/api/conf/settings/rest_framework.py)
- Unsplash API: 50 requests per hour in demo and 1,000 in production. [Documentation](https://unsplash.com/documentation)
- Unsplash API images must be hotlinked. [Hotlinking rule](https://help.unsplash.com/en/articles/2511271-guideline-hotlinking-images)
- Pexels API: 200 requests per hour and 20,000 per month, with a link to Pexels and photographer credit. [Documentation](https://www.pexels.com/api/documentation/)
- NASA restricts use of identifiable people and logos, and use must not imply endorsement. [NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/)
- Art Institute of Chicago: CC0 open access images. [Open access](https://www.artic.edu/open-access/open-access-images)
- Its API needs no key and allows 60 requests per minute. [API docs](https://api.artic.edu/docs/)
- The Met API needs no key and asks for at most 80 requests per second. [API](https://metmuseum.github.io/)
- Poly Haven's HDRIs, textures and models are CC0, useful for lighting device renders. [Licence](https://polyhaven.com/license)

### Inferences
- An Unsplash API image cannot properly be embedded in a self-contained page; a manual download under the Unsplash License can.
- The user should choose people photos by eye. Automated search is unlikely to return one consistent light and grade.
- A contact address in a Wikimedia User-Agent would expose personal data, so use a project URL or ask the user first.

### Gaps
- Blocked in this session: wikitech.wikimedia.org, mediawiki.org, unsplash.com, pexels.com, nasa.gov, api.openverse.org, metmuseum.github.io, api.artic.edu. Their terms above come from search summaries.
- Pexels and Unsplash original resolutions were not confirmed.
- Model releases for photos of people were not researched.

## Licence, last update, size, scripts, hooks and network (safety)?

### Takeaway
Most finalists are MIT and recently updated. Three points need action: taste-skill's Stop hook has a reported security problem, Apple forbids tilted or 3D devices under its marketing guidelines, and the 3D models require credit.

### Cited Findings
Stars and dates were read from GitHub on 23 December 2026. Size is repository size.

| Repo | Licence | Last push | Size | Stars | Scripts and network |
|---|---|---|---|---|---|
| [app-preview-craft](https://github.com/imshaikot/app-preview-craft-skill) | MIT; models CC BY 4.0 | 2026-09-25 | Not recorded | 16 | Node, Chrome, npm install |
| [app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) | MIT; bezels are Apple's | 2026-12-22 | 32 MB | 8,355 | Next.js editor |
| [open-design](https://github.com/nexu-io/open-design) | Apache-2.0 | 2026-12-23 | 3.6 GB | 113,203 | Large app; only one folder needed |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | 2026-12-23 | 196 MB | 132,754 | Node, Chrome, Stop hook |
| [image-scout](https://github.com/2039108952x-lab/image-scout) | MIT | 2026-11-07 | Not recorded | 2 | Node, network to photo APIs |
| [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | 2026-12-21 | 2 MB | 144,768 | None |
| [awesome-design-html](https://github.com/yzfly/awesome-design-html) | MIT text, attribution to VoltAgent | 2026-11-14 | 2.3 MB | 217 | External fonts or CDN |
| [designtaste](https://github.com/ethanplusai/designtaste) | MIT | 2026-12-17 | 162 MB | 382 | MCP |
| [brand-identity-skill](https://github.com/fatihaydost/brand-identity-skill) | MIT | 2026-12-09 | Not recorded | 616 | Python, local browser |
| [artistic-color-palettes](https://github.com/youssef4laa/artistic-color-palettes) | MIT text | 2026-10-24 | Not recorded | 6 | Python standard library, no network |
| [color-expert](https://github.com/meodai/skill.color-expert) | CC BY 4.0 | 2026-10-21 | Not recorded | 712 | None recorded |
| [banana-claude](https://github.com/AgriciDaniel/banana-claude) | MIT | 2026-12-22 | 28 MB | 1,336 | Paid Gemini calls |
| [garden-skills](https://github.com/ConardLi/garden-skills) | MIT | 2026-12-13 | 81 MB | 17,076 | Node, optional OpenAI calls |

- taste-skill's SKILL.md registers a Stop hook that searches several folders, including the open project's, for `gate.mjs` and runs it. [SKILL.md](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md)
- An issue dated 21 December 2026 reports that an opened project could supply its own `gate.mjs` and have it executed when `CLAUDE_SKILL_DIR` is unset. [Issue 293](https://github.com/Leonxlnx/taste-skill/issues/293)
- app-preview-craft's models come from Sketchfab authors and require credit. [Repo](https://github.com/imshaikot/app-preview-craft-skill)
- Apple's marketing licence covers apps available on the App Store from Apple Developer Program members. It prohibits cropping, tilting, added shadows or reflections, and 3D simulations of Apple products. [Apple guidelines](https://developer.apple.com/app-store/marketing/guidelines/)
- Apple offers official bezels, including Apple Watch Ultra 4 and Series 11. [Apple Design Resources](https://developer.apple.com/design/resources/)

### Inferences
- Copy taste-skill's photos and image rules, not the whole skill, which avoids the hook.
- auday-style tilted iPhones fall outside Apple's guidelines as written. A neutral, unbranded phone is safer for commercial pages. This is not legal advice.
- Low star counts (16, 6 and 2) mean little outside review of those repos.

### Gaps
- No full code security audit was done. brand-identity-skill's "Network and privacy" section was not read.

## Independent user opinions?

### Takeaway
Independent evidence is thin. It exists for taste-skill and is mixed; none was found for the visual quality of the mockup, colour or photo skills.

### Cited Findings
- Veloxthemes compared four skills on the same landing page, one attempt each. According to the search summary, taste-skill was a "strong second" but slow, and only it and Impeccable really changed the design. [Veloxthemes](https://veloxthemes.com/blog/impeccable-vs-taste-skill)
- Rams scored skill briefs and placed taste-skill lower (81.3) than UI UX Pro Max (95), Impeccable (88.5) and frontend-design (88.2). It judged written guidance, not finished pages. [Rams](https://www.rams.ai/guides/claude-design-skills)
- A taste-skill user complains that the agent does not fully follow it and still returns "AI slop". [Issue 106](https://github.com/Leonxlnx/taste-skill/issues/106)
- Another issue reports conflicting photo guidance. [Issue 272](https://github.com/Leonxlnx/taste-skill/issues/272)
- awesome-design-md users asked for mobile UI coverage. [Issue 42](https://github.com/VoltAgent/awesome-design-md/issues/42)
- A third-party review notes that coding agents do not load DESIGN.md automatically, so it must be referenced explicitly. [HoangYell](https://hoangyell.com/awesome-design-md-explained/)

### Inferences
- The two comparisons conflict because they measure different things: one finished page versus written instructions. Neither tests imagery or mockups.
- Stars show popularity, not visual quality.

### Gaps
- veloxthemes.com, rams.ai, paralect.com and reddit.com were blocked; the articles were read only as search summaries.
- No reliable independent before/after was found for awesome-design-md, nor any documented legal dispute over its brand files.
