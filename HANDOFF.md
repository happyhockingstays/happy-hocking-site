# Handoff

Updated Dec 7, 2026 (thirteenth session: Natalie's Dec 7 Loom). Before that: Dec 2, twelfth session, Natalie's review edits. Before that: Nov 19, eleventh session, Wave 1 week 8. Before that: Nov 16, eighth session, fixes and owner posts from Cole's Nov 16 call with Natalie, in pull request #12. Pull requests #3 to #11 are merged. Read this first in a new session, then `AGENTS.md`. **Everything that's left is in the punch list in `README.md`:** Netlify setup, questions for the clients, what Natalie should review, what they still owe, remaining build work and launch day.

The kickoff brief, brand guide, listing content, questionnaire and contract are in the "Happy Hocking" Claude project. The brief is `claude/website-build-handoff.md`.

## Thirteenth session (Dec 7): Natalie's Dec 7 Loom

One branch, `natalie-edits-dec-7`, from `main` at e9e5686 (after #19 merged).

- **Cabins page filters:** clicking a filter no longer jumps to the top. The router patches `history.replaceState`, so changing the address directly made it treat each click as a new page and reset the scroll. `update()` now goes through `router.navigate` with `resetScroll: false`. Clicking the group size that's already on turns it back to "Any group size", like the pool and games chips.
- **Guest guidebooks (new):** a **Guidebooks** collection in Pages CMS (`content/guidebooks/*.yml`). Each entry is a private page at `/guidebooks/<file name>`: the cabin photo, an "Open your guidebook" button, the rest of our cabins and the closing band. noindex in the page and in an `X-Robots-Tag` header, left out of the sitemap, never linked. The PDF is a Google Drive or Dropbox link, not an upload: the Clouds Reach guidebook has the street address and gate code, and this repo is public (Cole's call, Dec 7). It also keeps a 31 MB PDF off the Free plan's bandwidth. Clouds Reach is seeded with the old Wix PDF link, which dies at launch; Natalie swaps in a Drive link (README section 4). The old Wix guidebook address redirects to the new page (`docs/redirects.csv`, kind `guidebook`).
- **Logo:** no change. The header wordmark is the smoothed vector from Nov 17, served as a plain SVG. At 88px tall on a standard-density screen the small "STAYS" is about 10px, so it looks softer there than on a Retina screen, and the Loom softened it further.
- Checked: typecheck, build, copy check (no new flags), link check (71 pages), filters in a test browser (scroll stays put, un-toggle works, links like `?group=medium` still work), guidebook page on phone and desktop widths.

## Twelfth session (Dec 2): Natalie's review edits

One branch, `natalie-edits-dec-2`, from `main` at a9cefd0 (after Natalie's own Pages CMS edits that morning). From her Loom and her Dec 2 email to Cole.

- **About:** the team cards and heading are centered, and the names are bigger. The story photo moved under the "Our story" heading and runs down to the end of the text on computers (on phones it still follows the text).
- **Cabins page:** group filters are now couples and small groups (under 13), medium (13 to 19) and large (20 or more), plus a new "Private pool" filter (`groupSize` and `hasPool` in `src/lib/content.ts`). A cabin without a pool leaves Pool season empty. The intro no longer says every cabin has a pool.
- **Co-hosting:** "Why co-hosting is different" eyebrow over "It stays your home", whose 3 points now line up (CSS subgrid). A "Get in touch" button in the "What we handle" section jumps to the owner form. The proof tiles are 4.9+ Airbnb rating, 650+ 5-star Airbnb reviews and 2,400+ nights since 2025 (tile labels and the third tile are new Pages CMS fields; `replyTime` is gone). Jake's testimonial for The Johnny is the first owner testimonial, edited down as Natalie suggested, and the section is centered, with a lone testimonial in one wide card.
- **No pool promise anywhere:** footer, homepage proof strip and hero line, About intro, the Cabins, home and About page descriptions, the organization schema, 3 posts and the pools page eyebrow. Every cabin still has a hot tub, so hot tub claims stay.
- **No reply-time or "real person" promises:** Contact, FAQs, contact form thank-you, homepage story band and 4 posts (README section 3, item 6).
- **Blog covers:** 19 posts Natalie highlighted now use her uploaded Unsplash photos or the winter photos of The Farm, with new alt text and share images.
- Checked: copy check (no new flags, one old one fixed; the other 29 come from Pages CMS saves), typecheck, build, link check, post check, phone and desktop screenshots, and that Netlify serves photos whose folder names have spaces and a "+".

## Eleventh session (Nov 19): Wave 1, week 8

One branch, `wave-1-week-8`, from `main` after #14 and #15 merged (d3829cb). The last 2 new Wave 1 posts, written with the batch process.

- `/blog/moonville-tunnel` (P058) and `/blog/tar-hollow-state-park` (P059). One commit per page, each with its seed row and share image.
- Links: the 2 John Glenn Astronomy Park mentions owed since week 6 (`hocking-hills-map`, `family-weekend-getaways`) are linked in their own commit. Tar Hollow State Park is now linked from `weekend-getaways-in-ohio` and `day-trips-from-cincinnati`. No older post mentions Moonville, so it has no back links yet.
- Sources: ODNR's Moonville Tunnel, Zaleski State Forest, Tar Hollow State Park and Tar Hollow State Forest pages and map PDFs (read in a browser: ODNR refuses automated fetches), Vinton County's trail page and visitors bureau, ODNR's fire tower sign via the Historical Marker Database, the Buckeye Trail Association, and OpenStreetMap routing for drive times.
- No Confirm list for the hosts: Cole said these details are too small to ask about (Nov 19). The posts go with the sources: the county for bikes on the rail trail and Hope Schoolhouse's season, ODNR for the fire tower (enjoy it from the ground) and the General Store (call the park office first), and OpenStreetMap routing from Dunkle Creek Road for Dunkle Creek's drive time (its address doesn't geocode).
- Checked: post check, copy check (no new flags), typecheck, build, link check (70 pages), phone and desktop widths.
- Wave 1 is done. Next is Wave 2 (Page priority tab, from P104).

## Tenth session (Nov 18): Wave 1, week 7

One pull request, branch `wave-1-week-7` (from `main` at ac7e88e), written with the same batch process as week 6. Merge it after week 6 (#14): the 2 branches touch some of the same files (`docs/blog-seeds.csv`, the hub posts) but never the same lines.

- `/blog/directions-to-hocking-hills-ohio` (P108), `/blog/hocking-hills-welcome-center` (P070), `/blog/hocking-hills-map` (P081), `/blog/grocery-stores-in-logan-ohio` (P078), `/blog/family-weekend-getaways` (P118). One commit per page, each with its seed row, share image and 2 or 3 back links.
- Also fixed in the P070 commit: the state park visitor center hours in `old-mans-cave` and `day-trips-from-columbus-ohio` now say 10:00 am to 5:00 pm, the state's current listing.
- Sources: the ODNR park page and the park, trail and state forest map PDFs, the tourism association's welcome center, maps and shuttle pages, the Hocking County site, Walmart and Kroger store pages, the Scioto Post (the April 22, 2026 visitor center fire), the cabin files and policies. The pull request has a sources table per post.
- Steps that couldn't run: OpenStreetMap routing and a few page fetches needed approvals nobody answered, so drive times reuse the site's Nov 15 figures and Kroger Logan's hours come from its map listing. Both are on the hosts' Confirm list in the pull request.
- Owed once week 6 merges: link "John Glenn Astronomy Park" in `hocking-hills-map` and `family-weekend-getaways` to `/blog/john-glenn-astronomy-park`.
- Next: Wave 1, week 8 (P058 Moonville Tunnel, P059 Tar Hollow State Park).

## Status: every first-pass step is built

| Step | What | Status |
|---|---|---|
| 1 | Global layout | Done |
| 2 | Cabin page template and all 9 cabin pages | Done. Cole reviewed the template, no changes |
| 3 | Homepage | Done: the brand guide's 9 sections. The hero plays a video made from cabin photos |
| 4 | Cabins overview with filters | Done. Filters can be linked: `/cabins?group=small`, `?group=medium`, `?group=large`, `?pool=1`, `?games=1` |
| 5 | Co-hosting page with its own owner form | Done |
| 6 | About, FAQs, Contact with a topic picker | Done. About has placeholders for the story and headshots |
| 7 | Reviews system and `/review` form | Built and tested locally. The email step can't be tested until Netlify is connected |
| 8 | Blog index and post template | Done. The 13 Wix posts are moved (9 posts after merges) |
| 9 | 301 redirects from the old Wix site | Map drafted from the live Wix sitemap: `docs/redirects.csv`, explained in `docs/redirects.md` |

Not done yet outside the repo: Netlify site (waiting on the clients), branch protection, DNS. Pages CMS is installed on the repo. Cole opened it after the new screens were added (the 4 "Page:" screens and Blog posts) and saw no errors. Saving from those screens hasn't been tried.

## Ninth session (Nov 18): Wave 1, week 6

One pull request, branch `wave-1-week-6`, written with Cole's batch content instructions (5 pages a chat, every page through research, brief, draft, checks, a humanizer pass and a cold review by a separate reviewer).

- `/blog/cabins-in-ohio` (P045), `/blog/cabin-rentals-with-hot-tub` (P036), `/blog/cabins-with-pools-in-ohio` (P013), `/blog/lake-hope-state-park` (P056), `/blog/john-glenn-astronomy-park` (P057).
- P036 and P013 split the ground: the hot tub post covers privacy, seats, where each hot tub sits and hot tub safety; the pool post covers open dates, heated and saltwater pools and pool safety. Neither repeats the pools collection page.
- Back links: Lake Hope State Park from summer-weekend-getaways, fall-weekend-getaways and weekend-getaways-in-ohio; John Glenn Astronomy Park from things-to-do-in-hocking-hills-for-adults, day-trips-from-columbus-ohio, day-trips-from-cincinnati and weekend-getaways-in-ohio (the links owed since #10).
- Sources: ODNR park pages (Lake Hope's page refuses automated fetches and was read in a browser), the park's own JGAP FAQ, CDC and CPSC hot tub and pool guidance, NPS, Ohio Magazine, and OpenStreetMap routing for drive times. The pull request has a sources table per post.
- Answered by Cole on Nov 18 and applied: Dunkle Creek's hot tub seats 4; Dunkle Creek and Loch Llyn are under a roof, Valhalla Hills is partly under the deck, the rest are open-air; we provide pool towels (packing-list post fixed); posts give no pool temperatures; no telescope claim at Clouds Reach; no astronomy park street address.
- `npm run check` fails on `main` before this branch: the Pages CMS edits of Nov 17 and 18 brought in 21 copy flags (serial commas, a spelled-out number, an emoji, a heading period, "WiFi", a short FAQ answer). None are in this branch's files. Cole: leave these for the hosts.
- Open: the hosts' new FAQs (Nov 18) welcome weddings, parties and celebrations within the guest count, but policies.yml, AGENTS.md and several posts still say no parties or events. Waiting on Cole.
- Next: Wave 1, week 7 (P108, P070, P081, P078, P118), then week 8 (P058, P059).

## Eighth session, part 2 (Nov 16): 3 more owner posts

Pull request #13. Cole asked for more co-hosting posts from the owner topics the IA had held back, now that Natalie asked about them.

- `/blog/vacation-rental-co-hosting` (P128, seed "vacation rental co hosting", 70 at KD 38, plus "co hosting" 260 and "co host" 1,300). The IA had held these terms back. Cole cleared them on Nov 16.
- `/blog/short-term-rental-property-management` (P129, seed 720 at KD 17; 25 keywords and 22,330 a month, including "airbnb property manager" 2,900 at KD 15 as body copy).
- `/blog/vacation-rental-cleaning` (P130, seed 5,400 at KD 25; 8 keywords and 27,600 a month, including "airbnb cleaning checklist" 1,600).
- Seeds avoid "Airbnb" because Airbnb's name can't go in titles or headings. Airbnb phrasings are body terms.
- Sources: Airbnb's help article on what co-hosts can do (permission levels, payouts), the CDC's hot tub guidance (test strips, chlorine, bromine and pH), and the site's own policies and cabin files (check-in, check-out, pool dates, sleeps).
- Back links: P116 and P117 now link the 3 new posts, and the Co-hosting page's "Owner guides" list picks them up by category.
- Not written: management fees (the hosts' fees are unpublished) and short-term rental tax strategy (not in the keyword pool: it needs a SEMrush pull first).
- Checked: copy check, typecheck, build, link check (58 pages), post check, phone and desktop widths.

## Eighth session (Nov 16): owner posts and fixes from the call with Natalie

One pull request, #12, from Cole's Nov 16 call with Natalie (transcript in the Claude project chat).

- **2 owner posts, written ahead of their waves:** `/blog/hocking-county-lodging-tax` (P116, seed "hocking county lodging tax") and `/blog/buy-a-cabin-in-ohio` (P117, seed "buy a cabin in ohio"). Natalie said owners matter more to the business than any single booking, so the IA's owner posts moved up. New category **For owners** (Pages CMS), and the Co-hosting page lists those posts under "Owner guides" beside its FAQs. Sources: the county's lodging tax page, the county Regional Planning page, the commissioners' Feb 19, 2026 minutes, Ohio Admin. Code 5703-9-64, ohiohouse.gov for House Bill 109, WOUB's Nov 21, 2025 report, IRS Topic 415 and Publication 925. Both posts say they aren't legal or tax advice.
- **Co-hosting page:** new FAQ, "How is co-hosting different from a property management company?", from Natalie's own description (owners keep the listing, payments go straight to them, the company invoices for its work). No license claim: Natalie mentioned one, and it isn't verified.
- **Card photos on hover:** `CabinCard` fades through up to 5 photos (`cardPhotos` on each cabin, 3 picked per cabin) every 2.5 seconds on hover, on computers only. They load on the first hover, so pages cost no extra bandwidth until then. Reduced motion shows the first photo without cycling. New optional `cardImage`/`cardAlt` override the card's cover (set on The Farm, whose hero is the indoor court). Both are in Pages CMS.
- **Pages CMS help text:** Google titles, descriptions, About headings, post titles and summaries and the collection pages now say they're set for search and to check with Cole first. Cover photos say where photos may come from.
- **Christmas getaway ideas** cover: The Johnny's stone fireplace instead of a summer hot tub view.
- **New docs:** `docs/adding-a-cabin.md` (Natalie's question: everything a new cabin touches) and new sections in `docs/pages-cms-guide.md`: checking a change on the preview before it goes live, fields to leave alone, card photos and swapping a post cover.
- **Checked, not changed:** the logo SVGs are true vectors (6 paths, no embedded picture), but the outlines were traced from an image and have small bumps, which is what Natalie sees on a big screen. Fixed Nov 17: Cole smoothed the curve joins in Natalie's own file, same layout, and swapped it in (README section 2, question 19). The search bar fix she asked about is on `main` but wasn't live: it landed after Monday's 9:00 am publish.
- **Links owed since #7 to #11 merged, switched on:** 13 mentions in 8 posts now link to Cedar Falls, Rock House, Cantwell Cliffs, Lake Logan State Park, how to plan a group trip and day trips from Columbus, Ohio (the list in the project doc `claude/seo-ia-pending-changes.md`). The 3 Lake Logan State Park mentions that linked the state's page now link our guide, which leaves `weekend-getaways-in-ohio` with 2 outside links.
- **Netlify:** Natalie turned off the team login on Nov 16, so previews and the live address are open. Cole's Reviewer invite is dropped.
- Checked: copy check, typecheck, build, link check (55 pages, no orphans), post check. Hover screenshots in a test browser: cover, then the court, then the next photo, back to the cover on leave; no hover layers on a phone.

## Seventh session (Nov 15): 12 Wave 1 posts, event dates, Netlify checked

6 pull requests, all open, all branched from `main`. They were merged together in a test: no conflicts in any order, and the combined site passes the copy check, typecheck, build, link check (53 pages) and post check.

| Pull request | What | Pages |
|---|---|---|
| #6 | This season's event dates in 4 posts | Ash Cave, Old Man's Cave, both Christmas posts |
| #7 | Wave 1, week 3, part 2 | `/blog/day-trips-from-columbus-ohio` (P091), `/blog/things-to-do-in-logan-ohio` (P072) |
| #8 | Week 4, part 1 | `/blog/how-to-plan-a-group-trip` (P022), `/blog/family-reunion-ideas` (P020), `/blog/family-reunion-games` (P021) |
| #9 | Week 4, part 2 | `/blog/cedar-falls-hocking-hills` (P052), `/blog/hocking-hills-rock-house` (P053) |
| #10 | Week 5, part 1 | `/blog/weekend-getaways-in-ohio` (P099), `/blog/day-trips-from-cincinnati` (P092), `/blog/weekend-trip-packing-list` (P103) |
| #11 | Week 5, part 2 | `/blog/cantwell-cliffs` (P054), `/blog/lake-logan-state-park` (P055) |

- **Event dates (#6):** the park lists Holidays in Ash Cave (long called Christmas in Ash Cave) on Saturday, December 12, 2026, from 3:00 to 5:00 pm. The posts had said 5:00 to 7:00 pm from earlier years. The 61st Winter Hike is Saturday, January 16, 2027, starts 9:00 to 11:00 am. Both link to the park's event pages. They go stale after January.
- **Sources:** park facts come from the Ohio Department of Natural Resources (park pages, its 2024 trail maps, its events calendar and 2 Ohio Geological Survey publications). Logan's shops, museums and welcome center come from the Hocking Hills Tourism Association, the county's tourism bureau. Venue facts come from the venue (Columbus Washboard Co., Lake Logan Marina, the National Park Service for Chillicothe). Drive times inside the region use OpenStreetMap routing, rounded to 5 minutes; longer drives use the tourism association's figures. Each pull request has a sources table.
- **A fix (#10):** 7 lines said the Hocking Hills are under 3 hours from Cincinnati or Cleveland. The tourism association says about 2.5 and 3.5. Fixed.
- **Parallel pull requests:** each one adds its rows to `docs/blog-seeds.csv` in a different spot and never edits the same lines of an older post as another, which is why they merge cleanly. A link to a page in a different open pull request is written unlinked. The list to switch on after they all merge is in the Claude project doc `claude/seo-ia-pending-changes.md`.
- **Link wording:** Cedar Falls, Rock House and Cantwell Cliffs link with their place names, like Old Man's Cave and Ash Cave. The things-to-do post's trail headings now link to the new guides instead of the tourism association. Its Lake Logan heading now reads "Lake Logan State Park".
- **Still unlinked, waiting for their pages:** Lake Hope State Park (P056), Tar Hollow State Park (P059) and John Glenn Astronomy Park (P057).
- **Netlify, checked in the browser:** `main` is a branch deploy and has built after every merge. Netlify posts GitHub checks only on pull requests, which is why it looked like `main` never built. Notes-only commits show as "Failed" ("Canceled build due to no content change"), which is the skip working. Live is still pull request #1 (Nov 12) until Monday's publish. Cole isn't on Natalie's team yet, so the preview checks in README section 1 couldn't run. The team login covers the live address as well as the previews.
- **Quadratic:** the connector needs Cole to sign in, so posts were written from the Nov 15 export. The IA edits for all 23 shipped pages are in `claude/seo-ia-pending-changes.md`.
- **Next:** Wave 1, week 6 (P045, P036, P013, P056, P057), then weeks 7 and 8. 12 new posts left.

## Wave 1 posts, week 3, part 1 (Nov 15)

2 more posts, in pull request #5 (merged Nov 15): `/blog/cabins-in-columbus-ohio` (P041) and `/blog/logan-ohio-cabins` (P040). Both are cabin guides built from the cabin files, with Lake Logan facts from the Ohio Department of Natural Resources.

- The Columbus post says plainly that the cabins aren't in Columbus: they're about an hour southeast, with Valhalla Hills the closest at about 45 minutes.
- The Logan post says plainly that no cabin is on Lake Logan (the closest are about 15 minutes away) and points to Loch Llyn's private lake.
- Neither states how many cabins there are. The Logan post says "a few more of our cabins" for the ones in other towns.
- Still to write from week 3: day trips from Columbus (P091) and things to do in Logan (P072).
- The footer signup now posts to Mailchimp (form address in Site settings).
- Netlify is linked and builds pull request previews, which sit behind Netlify's team login. It didn't build `main` after the merges. See README section 1.

## Wave 1 posts, weeks 1 and 2 (Nov 15)

5 new posts, in pull request #4 (merged Nov 15): `/blog/christmas-cabin-rentals` (P084), `/blog/christmas-getaway-ideas` (P106), `/blog/family-reunion-venues` (P019), `/blog/old-mans-cave` (P050) and `/blog/ash-cave` (P051). The other 5 posts in those 2 publish weeks were already on the site.

- Written to `docs/blog-writing.md`. Park facts come from the Ohio Department of Natural Resources (trail lengths and ratings, park and visitor center hours, the shelter houses, the Ash Cave fire tower, Christmas in Ash Cave and the Winter Hike). Cabin facts come from the cabin files.
- Event dates aren't stated, only the pattern ("usually the third Saturday of January"), because the park hadn't published this season's dates. The fire tower is noted as closed as of November 2026, per the state forest's page.
- Covers are cabin photos: no park photos are in the repo, since the clients don't own any.
- 7 older posts link to the new ones. Seeds of pages that aren't written yet ("family reunion ideas", "family reunion games", "weekend getaways in Ohio", "Cedar Falls") are in the copy unlinked.
- New: `npm run posts` checks each post against its seed and supporting terms in `docs/blog-seeds.csv`. Only posts that are written are listed there. The full plan stays in the IA, because this repo is public.

## Sixth session (Nov 15): pre-launch pass

Done without Netlify, in pull request #3 (merged Nov 15). Nothing here has been seen on a Netlify preview yet: see README section 1.

- **Pull request #2 folded in:** the 404 page and the "direct costs less" edit. It had fallen behind `main` and conflicted in `scripts/postbuild.mjs`.
- **4 collection pages** at the IA's URLs: `/hocking-hills-cabins-with-pool` (seed "hocking hills cabins with pool"), `/hocking-hills-large-group-cabins` ("cabin rentals for large groups"), `/hocking-hills-cabins-with-game-room` ("cabins with game rooms") and `/hocking-hills-luxury-cabins` ("luxury cabins hocking hills"). One template (`src/pages/CollectionPage.tsx`), words in `content/collections/*.yml`, editable in Pages CMS. Sleeps, bedrooms, towns and pool dates come from the cabin files, so they can't drift. Each page has CollectionPage, BreadcrumbList and FAQPage schema. Linked from the footer ("Find a cabin"), the Cabins page and each other, never the top menu.
- **Judgment calls on those pages:** the luxury page shows 6 cabins, picked for a sauna, a heated pool, a lake or acreage. The large group page lists the 7 cabins that sleep 10 or more (the IA's range), while the Cabins page filter still calls 13 or more a large group. The luxury H1 and H2 use "luxury cabins in Hocking Hills" and "Hocking Hills luxury cabins"; the exact seed is in the Google title, the description and the first line. Indoor pools and log cabins aren't targeted (the IA's rules).
- **Links from older posts:** 6 posts now link to the collection pages with their seeds. The 3 links to filtered views of the Cabins page were swapped for collection pages.
- **Privacy page** at `/privacy`, in the footer. A plain-language draft for the clients to read.
- **Share images:** 29 cards in `public/images/share`, one per page, made by `scripts/make-share-images.py`. `seo()` finds them by name.
- **Technical fixes:** `/cabins?group=` and `?games=` are out of the sitemap. Photos inside posts go through the image service on Netlify and carry their width and height. Share tags carry the image size and alt text. The homepage has WebSite schema.
- **Cabin pages:** the map placeholder is gone. The section keeps the town note and drive times, side by side.
- **New checks:** `npm run check` now covers collection pages. `npm run links` (after a build) reports broken links, link wording that points at 2 pages and pages nothing links to.
- **New doc:** `docs/blog-writing.md`, Cole's blog playbook fitted to this site, for the Wave 1 posts.
- Checked: copy check, typecheck, build and link check pass. 34 pages, 30 in the sitemap, no duplicate titles or descriptions. Screenshots of every new page at phone and desktop widths: no sideways scrolling. The Hospitable search card shows empty in the test browser because it can't reach Hospitable.

## Fourth session (Nov 12): SEO on-page pass

Every page that was already in the repo now targets its seed from the approved IA (v1.1, published in Lookout as client slug `hh-5cbs23`). The IA lives in Cole's Quadratic file; Lookout shows the same map.

- **Home, cabins overview, co-hosting:** titles, descriptions, leads, alt text and one H2 or FAQ each carry the seed ("cabins in hocking hills", "hocking hills cabin rentals", "hocking hills property management"). The approved brand headlines didn't change. The cabins page H1 is now "Hocking Hills cabin rentals".
- **Cabin pages:** each has a seed with search volume (the cabin name stays in the URL, nav and H1). New optional field `aboutHeading` (Pages CMS: "About this home, heading") puts the seed in the About H2; blank falls back to "About this home". Fact fixes: Valhalla Hills and Rickenbacker Ridge are about 40 minutes from Old Man's Cave, not 20 to 30, and Valhalla's copy no longer mentions milestone birthdays (the events rule).
- **Blog:** the 11 Wix posts are now 9 posts at their IA slugs (`/blog/cabins-for-winter`, `/blog/fall-weekend-getaways`, `/blog/summer-weekend-getaways`, `/blog/pickleball-getaways`, `/blog/large-group-cabin-rentals-ohio`, `/blog/how-to-plan-a-family-reunion`, `/blog/things-to-do-in-hocking-hills-for-adults`, `/blog/weekend-getaways-from-columbus-ohio`, `/blog/vacation-rental-by-owner-ohio`). The fall foliage post merged into the fall weekend post and the "explore" post into the things-to-do post. Each post was retargeted (title, Google title, summary, intro, H2s, internal links using the target page's seed as the anchor) and has 3 to 5 FAQs.
- **Post FAQs:** new optional `faqs` list on posts (Pages CMS: "FAQs at the bottom of the post", below the post body), shown under the post with FAQPage schema. Also a `updated` date field.
- **Redirects:** every old Wix post address points straight at its new slug. The posts' first addresses on this site redirect too (kind `renamed` in `docs/redirects.csv`, written as same-site rules by `scripts/postbuild.mjs`). Added the 3 missing Wix addresses from the IA's redirect map: `/valhallacopy`, `/dunkle-creek`, `/lead-collection`.
- **Airbnb trademark line:** Airbnb's trademark guidelines ask any site that names Airbnb to say it isn't affiliated. It's now in the footer and under the owner form. Airbnb and Vrbo may appear in body copy and URLs, never in titles or headings (Cole's rule, matching Airbnb's guidelines).
- Checked: `npm run check`, `npm run typecheck` and `npm run build` pass, no broken internal links, no anchor text pointing at 2 different pages, FAQ schema on posts and cabins, and screenshots of the changed sections at phone and desktop widths.

## Third session (Nov 11)

- **Accounts:** Cole started transferring this repo to Natalie's GitHub account (`happyhockingstays`). Her Netlify site (`animated-kheer-a8b74a.netlify.app`, Free plan, she's the only member) still points at an empty repo. On Free, a private repo only deploys the owner's commits, so this repo goes public. Cole emailed her the setup steps (punch list section 1): accept the transfer, make it public, give Netlify, Pages CMS and Claude access, link Netlify with `live` as the production branch and `main` as a branch deploy, turn on forms, invite Cole as a Reviewer.
- **Staying on Netlify Free:** `main` builds as a free preview (`main--animated-kheer-a8b74a.netlify.app`). The real site builds from `live`, which `.github/workflows/publish.yml` updates from `main` on Mondays and Thursdays (only if something changed) or on demand. Notes-only commits skip the build (`netlify.toml`). The preview is never indexed (`vite.config.ts` checks `CONTEXT`). The hero video was re-rendered at 24 fps and a higher CRF: 2.8 MB wide, 1.6 MB tall, down from 4.1 MB and 2.4 MB.
- **Team photos:** Natalie's and Dave's headshots are on the About page, and the photo of the 2 of them is in the homepage story band (now square, framed toward the top). Dave's headshot and the team photo are under 600 px, so ask for larger versions.
- **Mailchimp:** the "connected site" script is a new Site setting (`mailchimpSiteScript`), loaded in the page head on every page. Mailchimp can only verify it once happyhocking.com is live. The footer signup still needs the embedded form's address (`mailchimpAction`).
- **Blog:** all 13 Wix posts handled. 11 are in `content/blog` with their old names, edited only for the brand rules and facts, and illustrated with cabin photos instead of the Wix stock photos. The 2 "2026 winter guide" posts were Wix HTML boxes with no readable text, so their old addresses go to the winter weekend post. Every old address now redirects permanently. The sample post is deleted. `scripts/check.mjs` lets the business name "Oasis Coffee Shop" through the banned-word check.
- **Drive times** for every cabin to Old Man's Cave, Ash Cave, Cedar Falls, Lake Logan and downtown Logan (plus Lancaster for Rickenbacker Ridge and Columbus for Valhalla Hills). Looked up from the questionnaire addresses with the US Census geocoder and OpenStreetMap routing, rounded to 5 minutes, keeping the listing's number where it gave one. Dunkle Creek's address didn't match exactly, so its times use the road.
- **Share image:** `public/images/brand/og-happy-hocking-stays.jpg` is now The Farm's pool with the logo card.
- **Old co-hosting domain:** `scripts/postbuild.mjs` sends every page of hockinghills-hosting.com to `/co-hosting` once that domain points at Netlify.
- **Natalie's answers:** no larger photo originals; summer photos are the default; no fall photos at Dunkle Creek or The Johnny for now; bedroom numbers match Airbnb (Pickle Hill's Airbnb text has Bedrooms 4 and 5 swapped). Both old domains are registered at GoDaddy in an account the clients don't control yet.

## What was checked, and what wasn't

- Every page was built and screenshotted at phone and desktop widths: no broken photos, no sideways scrolling, no console errors.
- Forms were filled in and submitted in a test browser with Netlify's endpoint faked: the right fields go out for the review, contact and owner forms, the thank-you and error states show, required fields block an empty send, and `?cabin=` picks the cabin.
- Reviews were tested with 4 temporary fake reviews (homepage carousel, cabin section, star badge with the toggle on), then removed. No review files are in the repo.
- `npm run check`, `npm run typecheck` and `npm run build` pass.
- The hero video was played in a test browser at computer and phone sizes. With reduced motion turned on it stays a still photo until the visitor presses play.
- **Not verified:** a real Netlify form submission and its email, the Image CDN, the redirect rules on Netlify, and saving from the new Pages CMS screens. All need the Netlify site.

## How it's built

- Same stack as Serenity Lodge (TanStack Start, prerendered, Netlify). The difference: every fact and photo lives in YAML under `/content` so the clients can edit it in Pages CMS.
- `content/lib.mjs` loads and defaults the content. `content/vite-plugin.mjs` exposes `virtual:content` (settings, policies, page copy, published reviews, post summaries, cabin cards) and turns each cabin file and each blog post into its own page chunk.
- Page copy for Home, Co-hosting, About and FAQs is in `content/pages/*.yml`. Approved brand headlines are fixed in the page code.
- Blog posts are markdown in `content/blog`. A post with `draft: true` is built only while the site is still blocked from search engines, so the template can be reviewed before launch.
- Forms are Netlify Forms: `insider-list`, `contact`, `owner-inquiry`, `review`.
- `scripts/postbuild.mjs` tidies the sitemap and writes `_redirects` from `docs/redirects.csv`.
- The homepage hero video (`public/video/`) is made from 7 cabin photos by `scripts/make-hero-video.py`: slow pans, crossfades, a clean loop, a wide cut and a tall cut. It's a one-off tool, not part of the build. `src/components/HeroVideo.tsx` fades it in over the hero photo and has a pause button.

## Decisions

Cole has been through every default from both sessions (Nov 9). Settled:

- First session's defaults accepted. The Valhalla tagline is "fine for now" and the top banner stays.
- Instagram is @HockingHillsHosting. Hero photos follow each Airbnb listing.
- Owner fees and fit criteria are not published. The service area lists the 5 towns they host in.
- Phoenix Landing redirects to `/cabins`.
- The homepage hero should look like a video, as on Serenity Lodge. Done with a clip made from photos, since the clients haven't sent footage.
- The drafted copy (17 guest FAQs, "3 things we do really well", service cards, team roles) goes to Natalie when Cole asks her to review the site.

How the hero photos were picked: the main photo and 4 key shots on every cabin match the lead photos on its Airbnb listing. Where Airbnb leads with an indoor shot (Loch Llyn's bedroom, Clouds Reach's sunroom, Rickenbacker Ridge's poker table), the first outdoor photo from the same set is the main photo. Where Airbnb shows a fall or dusk version that isn't in the Dropbox set, the same view in daylight is used (Valhalla Hills, Dunkle Creek, The Johnny).

Other choices made while building, all easy to change: the homepage cabin row shows every cabin; the Hocking Hills photo band uses Loch Llyn's lake; review sections stay hidden until a review is published; the Contact topic picker swaps between 2 separate forms; the review form's month is a dropdown of the last 18 months and the phone bottom bar is hidden there; blog post addresses keep their Wix names; posts not moved yet redirect to the blog page as temporary redirects.

## Fifth session (Nov 15): Hospitable widgets

- Booking widget code is in every cabin file. Property IDs: Valhalla Hills 752630, Loch Llyn 1094000, Clouds Reach 1160468, Pickle Hill 1385354, Rickenbacker Ridge 1516018, The Farm 1727924, Dunkle Creek 1963708, The Johnny 2023752, Lazy Deer 2501719.
- Site settings now has 2 Hospitable fields: `searchWidget` (the search bar, Hospitable Step 2, `results-url="/search"`) and the new `searchResultsWidget` (Hospitable Step 1). The new `/search` page shows the results: noindex and left out of the sitemap.
- Tested on the preview Nov 16 (after Natalie opened up the Netlify team setting): all 9 booking widgets load; a homepage search lands on `/search` with prices; dates and guests carry onto the cabin page (Loch Llyn, $2,653 for Nov 20 to 22, same as the result). Hospitable's result photos confirm 8 property IDs match their cabins. Lazy Deer (2501719) works on its page but isn't in Hospitable's property search yet: Natalie adds it in Hospitable. Search results still link to the old Wix cabin addresses (Hospitable's property URLs), which redirect to the new cabin pages at launch with the dates kept.
- Layout fixes Nov 16: the homepage hero clipped the search widget's date picker (the photo and video now clip in their own layer), and `/search` shows the results widget full width instead of in a card, because it draws its own full-width search band.
- Search bar (Nov 16): no card around it on the homepage, Cabins page and collection pages. Hospitable's bar sizes itself to the window (up to 1200px, centered on its box) and ignores any card, so the box spans the page width. Pages CMS audit the same day: every field in every content file is editable (11 screens, 0 gaps). Main-page Google titles and descriptions live in `src/routes`, not Pages CMS, on purpose.
- Hospitable's Step 3 script is not used. Its booking loader (`widget-loader.prod.js`) already reads checkin, checkout, adults, children, infants and pets from the page address and adds them to the booking iframe. It also checks that the cabin's name appears on the page and pings Hospitable with the page address.

## Placeholders still in the site

Natalie's story, bios, owner testimonials (hidden until one is added), guest reviews (hidden until one is published), a real Hocking Hills photo and the Mailchimp address.

## Tracking (Nov 23)

GTM and GA4, set up to section 8.6 of Cole's website playbook, ported from WentDirect. The full setup, the events and Cole's steps are in `docs/tracking/README.md`.

- Container `GTM-MNB9PCPW` (in Site settings). GTM loads only on a production build on happyhocking.com (`VITE_TRACKING` in `vite.config.ts`, the same check as the noindex switch), and only once `gtmId` is set in Site settings. Consent defaults run first, then the container's new-style install code (no noscript iframe). The `gtm.js` tag is created by that inline script, because React hoists `<script async src>` above everything else in `<head>`.
- One event per kind of conversion (Cole, Nov 23, replacing the first day's shared `generate_lead`): the site pushes `guest_inquiry` (contact form, with the cabin picked), `cohost_inquiry` (co-hosting form), `newsletter_signup` (with `signup_location`) and `form_start`. Inquiry events fire only after Netlify accepts the form. Nothing personal goes into the dataLayer.
- Bookings come from Hospitable: with `GTM-MNB9PCPW` in Hospitable's Marketing tab, its booking flow sends `view_item`, `add_to_cart`, `begin_checkout` (the Reserve click), `add_payment_info` and `purchase` to the same container. Their exact names are unconfirmed until GTM Preview on launch day. GA4 needs booking.hospitable.com in its cross-domain list.
- The Mailchimp pop-up isn't counted: it only shows on the verified live domain, so whether its form can be seen from the page is a launch-day check.
- `data-track` on the header, mobile menu, mobile bar, homepage and co-hosting heroes, the booking card, the closing band and the footer, for GTM's click tracking.
- `/privacy#choices`: an advertising cookie switch (cookie `hh_ads_optout`), fixed in `src/pages/PrivacyPage.tsx`.
- GA4 property `G-P9ZPMEE9TJ`, not linked to the container, so the import file carries its own Google Tag. `python3 scripts/gtm-container.py GTM-MNB9PCPW G-P9ZPMEE9TJ` writes the import file `docs/tracking/happyhocking-gtm.json`: 20 tags (a Google Tag, 15 GA4 event tags each on its own trigger, the Conversion Linker and 4 paused Google Ads conversion tags), 14 triggers, 11 variables. Cole imported the first version on Nov 23; the new one goes in with Overwrite.
- Tested in a headless browser with tracking forced on: each form pushes its event once, a failed send pushes none, no name or email reaches the dataLayer, the switch sets and clears the cookie and the next page load starts with ad consent denied. A normal build has no GTM at all.

## Photos

- All 748 gallery photos have hand-written descriptions (alt text).
- 57 photos are under 2000 px wide. They're fine in cards, tiles, the cabin page mosaic and gallery thumbnails. They only look soft opened full screen on a big monitor, or stretched full width.
- 10 of the 57 are a cabin's main photo or one of its top 5. Cole emailed Natalie for those on Nov 9. `docs/photos-to-resend.csv` is sorted by priority.
- Not in the Dropbox set at all, but on Airbnb: Valhalla Hills at dusk with the fire going, Dunkle Creek at night and in fall, The Johnny's fall fire pit and pond, Pickle Hill's stone fire pit.

## Known loose ends

- `_web-ready/_transfer-temp/` on Cole's Mac holds empty leftover files and can be deleted.
- Pages CMS shows no errors, but these haven't been used for real yet: saving a blog post (the body field and the file name made from the title), and the reference fields for "Similar cabins" and a review's cabin.
- The old domains (hockinghills-cabinrentals.com and hockinghills-hosting.com) moved from GoDaddy to Natalie's Hostinger account on Nov 17. Hostinger says 5 to 7 days to finish.
