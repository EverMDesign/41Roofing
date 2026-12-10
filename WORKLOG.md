# public — Work Log

A running log of work sessions, changes, and decisions for this project.

---

## 2026-09-16 — 23:55

41 Roofing service area buildout: Deployed 6 Sonnet research agents for Burleson, Crowley, Arlington, Joshua, Cleburne, and Keller TX. Created docs/Service Areas/ with comprehensive MD profiles per city (history, landmarks, weather/storm data, roofing industry relevance, SEO keywords, community connection points). Converted all landmark and homes images to WebP, added to hero banners and about sections on each service area page. Rewrote all service area page copy with geo-targeted content from research (city history, nicknames, specific neighborhoods, hail/storm stats, housing stock data). Added SEO alt tags to every image across all 6 service area pages and the template hero. Reduced hero overlay opacity for better landmark visibility. Commented out Projects section on service area pages (documented in revisit.md). Converted and added 41 Roofing logo to header and footer nav. Connected service area city links in homepage Proudly Serving section. Built TrustBar component with ARCO, Yelp, BBB, and BuildZoom badges. Added full-width Google Maps embed above footer. Updated footer: added missing service links (Gutters, Exterior Repairs), replaced Company section with Areas linking to all 6 cities.

**Files:** src/components/ServiceAreaTemplate.tsx, src/app/areas/*/page.tsx, src/components/sections/TrustBar.tsx, src/components/sections/MapEmbed.tsx, src/components/sections/ServiceAreas.tsx, src/components/sections/Diagnosis.tsx, src/components/Header.tsx, src/components/Footer.tsx, src/app/page.tsx, docs/Service Areas/*.md, docs/revisit.md

**Status:** ✅ Complete

---

## 2026-09-19 — 09:10

Added layered spam protection (honeypot + Cloudflare Turnstile) to all 41Roofing forms. Honeypot: hidden name="company" field catches lazy bots with silent 200 response. Turnstile: invisible browser challenge catches sophisticated bots — reusable Turnstile.tsx component renders widget in invisible mode, each form passes cf-turnstile-response token in submit body, API endpoint verifies token server-side via Cloudflare siteverify before processing. Added per-field validation errors, checkbox accessibility (id/htmlFor/cursor-pointer), address validation (2 commas + state abbreviation + ZIP), and address parsing into separate GHL fields (address1, city, state, postalCode). Updated three skills: /form-check owns client-side (honeypot field, Turnstile widget, validation, NEXT_PUBLIC_TURNSTILE_SITE_KEY); /ghl-connect owns server-side (API endpoint, honeypot rejection, Turnstile verification, TURNSTILE_SECRET_KEY); /site-check audits both layers and delegates to the appropriate skill.

**Files:** src/components/Turnstile.tsx, src/components/QuoteForm.tsx, src/components/InspectionModal.tsx, src/components/sections/Contact.tsx, src/app/api/submit-form/route.ts, src/app/layout.tsx, src/lib/validation.ts, src/lib/ghl-client.ts, .env.local, ~/.claude/skills/form-check/SKILL.md, ~/.claude/skills/ghl-connect/SKILL.md, ~/.claude/skills/site-check/SKILL.md

**Status:** ✅ Complete

---

## 2026-09-22 — 21:27

Diagnosed production form issues on 41Roofing. (1) Forms not redirecting after submit: replaced router.push('/confirmation') with inline success messages on all 3 forms (QuoteForm, InspectionModal, Contact) — form swaps to aqua checkmark + 'REQUEST RECEIVED' message on success, matching Kingdom Care pattern. Removed useRouter imports. (2) Names not saving in GHL on prod: identified root cause — Turnstile verification failing in production (domain not configured or code not deployed), causing API to reject submission, while EverReach tracking script auto-captures the form data and creates a contact with raw fname/lname fields instead of mapped firstName/lastName. Fix: ensure Turnstile site key includes production domain in Cloudflare dashboard and deploy latest code.

**Files:** src/components/QuoteForm.tsx, src/components/InspectionModal.tsx, src/components/sections/Contact.tsx

**Status:** ✅ Complete

---

## 2026-09-22 — 13:40

Form system overhaul: fixed validation bypass, added requestSubmit pattern, auto-reset success messages, server-side format validation, privacy/terms pages, footer links, brand color update, URL slug corrections. Aligned all 3 forms (QuoteForm, Contact, InspectionModal) with Kingdom Care pattern — type="button" + requestSubmit() prevents EverReach from capturing invalid submissions. Updated /form-check skill with all new patterns.

**Files:** src/components/QuoteForm.tsx, src/components/sections/Contact.tsx, src/components/InspectionModal.tsx, src/components/Footer.tsx, src/app/api/submit-form/route.ts, src/app/privacy-policy/page.tsx, src/app/terms-and-conditions/page.tsx, src/app/globals.css, ~/.claude/skills/form-check/SKILL.md

**Status:** ✅ Complete

---

## 2026-10-28 — 11:38

Connected 41Roofing to WorkPress and built the two pages it was missing. Ran workpress-connect to lay the plumbing (workpress-api.ts, workpress-types.ts, workpress-schema.ts, webhook route, env vars), fixed a real bug in the generated schema adapter (it called a generateProjectSchema/schema-types API that no longer exists in the current schema-builder output — rewrote it against the actual buildProjectSchema/BusinessConfig/ProjectConfig API). Ran workpress-pages to build /projects (city filter + load-more via URL params, service area map, empty states) and /[city]/[slug] (hero, before/after slider, lightbox gallery, related projects, GHL-wired CTA form via the existing QuoteForm, full JSON-LD schema). Wired ServiceAreaMap into the archive page with 41Roofing's brand colors, added the Projects link to the header nav (desktop + mobile), and fixed BeforeAfterSlider to a fixed 16:9 aspect ratio after discovering a CompanyCam-tagged 'before' photo was actually a pre-made before/after composite graphic that blew out the layout. Diagnosed and fixed a DNS typo in NEXT_PUBLIC_DASHBOARD_URL (www.app.workpressapp.com -> app.workpressapp.com) and an inactive-subscription 403 that were both silently masked by getProjects()'s fail-safe empty-array return. Committed and pushed all of it, then pushed the real WorkPress + Mapbox env vars to Vercel production (none existed there before) and triggered a fresh deploy — confirmed live: /projects and both current Burleson project detail pages return 200 on www.41roofing.com. Separately diagnosed a rejected Google Business Profile post for an older/renamed project (project no longer exists under that slug in WorkPress) and confirmed via Local Falcon that this GBP location isn't OAuth-connected there.

**Files:** src/app/projects/page.tsx, src/app/projects/loading.tsx, src/app/[city]/[slug]/page.tsx, src/app/api/revalidate/route.ts, src/app/sitemap.ts, src/app/layout.tsx, src/components/Header.tsx, src/components/ServiceAreaMap.tsx, src/components/projects/*, src/lib/workpress-api.ts, src/lib/workpress-types.ts, src/lib/workpress-schema.ts, src/lib/related-projects.ts, WORKPRESS_INTEGRATION.md, WORKPRESS_STANDARDS.md, WORKPRESS_UNMAPPED.md

**Status:** ✅ Complete
**Next Steps:** Register the WorkPress webhook (POST https://www.41roofing.com/api/revalidate with REVALIDATE_SECRET) in the dashboard. Confirm whether re-checking the GBP toggle on a project actually retriggers a GBP post (no new post appeared in Business Profile Manager after the user tried it). Push a corrected GBP post pointing at one of the two current live Burleson project URLs.

---

## 2026-10-28 — 11:39

Fixed the schema.org duplicate-#business bug: project pages were independently rebuilding a full business entity from live WorkPress org settings (LocalBusiness, unnormalized phone) while the root layout already built one from the static schema-business.ts config (RoofingContractor, normalized phone) — same @id, conflicting data. workpress-schema.ts now passes includeSitewide: false and references the layout's node by @id instead. Fixed the breadcrumb's city link, which 404'd (hardcoded /{city} with no areaPathPrefix); added geo to the business config (verified against Google Maps). Added a generic cityUrl override field to ProjectConfig (schema.ts) so a site with hand-curated service-area hub slugs can skip the default areaPathPrefix+slugify derivation — not used on this site, added to keep schema.ts in sync with Kingdom Care's copy, which does need it.

**Files:** src/lib/schema-business.ts, src/lib/schema.ts, src/lib/workpress-schema.ts

**Status:** ✅ Complete
**Next Steps:** GBP posting is currently disabled by Google at the account level for a content policy violation — needs resolution through Google's own appeal process before any further GBP testing is useful. Code-side fixes (JPG-forced photos, no phone/URL in post text, UTM-tagged Learn More link) are ready in the WorkPress dashboard repo for whenever that's lifted.

---

## 2026-10-28 — 14:49

Diagnosed and fixed a bad state value ('TE' instead of 'TX') on project 62 (complete-remodel-in-burleson-tx) that was showing up in the detail page's eyebrow text and the JSON-LD schema's areaServed place name — traced both back to the single project.address.state field with no other duplicate copies anywhere in the code. User fixed the value directly in the WorkPress database (dashboard edit UI reportedly had no way to change it); confirmed via the public API that it now reads TX. Explained that a direct DB edit doesn't trigger any revalidation on its own (bypasses WorkPress's application layer entirely, and the webhook still isn't registered in the dashboard anyway), then manually POSTed to /api/revalidate with the real secret to force the fix live immediately instead of waiting out the 1hr ISR window — confirmed live: page title, eyebrow text, and schema all now show TX/Texas. Separately fixed a real bug on the project detail page: project.description was being dumped into a single <p>, collapsing every \n\n-separated paragraph from WorkPress into one run-on block of text. Now splits on blank lines and renders one <p> per paragraph; same fix applied to the workpress-pages skill template so future sites don't repeat it. Also picked up and shipped the user's parallel schema-business.ts cleanup (removed duplicate contactPoint/openingHoursSpecification entries, fixed a Saturday-hours typo, swapped a share.google link for a stable Google Maps CID, added hasOfferCatalog/knowsAbout/hasMap). Committed and pushed both fixes, confirmed the new Vercel production deployment is live and verified on www.41roofing.com.

**Files:** src/app/[city]/[slug]/page.tsx, src/lib/schema-business.ts, src/lib/workpress-schema.ts

**Status:** ✅ Complete
**Next Steps:** Register the WorkPress webhook (POST https://www.41roofing.com/api/revalidate with REVALIDATE_SECRET) in the dashboard so future edits sync automatically instead of needing a manual revalidate call or a DB fix again. Confirm with the user whether the WorkPress dashboard's address-edit form genuinely has no way to set State (a real product bug worth fixing in the WorkPress codebase itself) or whether that was a one-off issue with this specific project record.

---

## 2026-10-28 — 14:50

Schema.org fixes on the business schema per review: removed duplicate opening hours (openingHours + openingHoursSpecification both present), corrected Saturday hours typo (9am-6pm -> 8am-5pm to match weekday pattern), converted telephone to E.164 format, replaced weak share.google sameAs link with the decoded full Google Maps CID URL, added priceRange/hasMap/hasOfferCatalog/knowsAbout, and collapsed duplicate contactPoint entries into one.

**Files:** src/lib/schema-business.ts

**Status:** ✅ Complete
**Next Steps:** Add remaining sameAs profile URLs (Facebook, Instagram, BBB, Yelp, Nextdoor) when available.

---

## 2026-10-28 — 16:55

Audited the service-area pages: 6 static per-city page.tsx files (no central data file, no dynamic [slug] route, no archive page beyond a homepage teaser list in sections/ServiceAreas.tsx) — an architecture inconsistency vs. the newly standardized service-area-pages skill pattern. Schema wiring (schema-business.ts / BUSINESS_CONFIG / buildServiceAreaSchema) was already correct, no drift bug found here unlike Kingdom Care. Wrote a detailed migration prompt (not yet executed — no code changed in this repo) for a developer/agent to convert the 6 static files into the dynamic-route + central-data-file pattern, add the missing archive page, and sync any hardcoded references (BUSINESS.areaPages, nav, sitemap) to the new central array. Prompt explicitly requires zero visual/content changes — byte-identical copy, routing only.

**Status:** 📝 Planned (prompt drafted, not run)
**Next Steps:** Hand off the migration prompt to a dev/agent session scoped to this repo to execute the static-to-dynamic conversion and add the archive page.

---

## 2026-10-28 — 16:55

Refactored 41 Roofing's service-area pages from 6 hand-written static routes into the dynamic-route pattern per the service-area-pages skill, with zero visual/content changes. Created src/lib/service-areas-data.ts as the single source of truth for all 6 cities' content (hero/about/services/neighborhoods/reviews/projects/FAQ), moved verbatim from the old page.tsx files, and added metaTitle/ogImageAlt fields to the ServiceAreaData interface for generic metadata generation. Replaced the 6 static folders with src/app/areas/[slug]/page.tsx (generateStaticParams + generateMetadata + notFound() for unknown slugs) and built the previously-missing archive page at src/app/areas/page.tsx (hero + city grid, reusing the ProjectCard visual pattern). Eliminated 4 other hardcoded 6-city-slug lists that had drifted into a single-source-of-truth pattern: BUSINESS.areaPages in schema-business.ts, the header's service-areas dropdown, the footer's Areas column, and the homepage teaser section — all now derive from serviceAreas. Also updated sitemap.ts to generate area URLs from the same array instead of 6 hardcoded entries, and added the new /areas archive URL. Verified via tsc --noEmit, next build (all 6 routes statically generate), npm run lint (no new errors in any touched file), and a byte-for-byte HTML diff against the pre-refactor build (stashed changes, rebuilt originals, restored, rebuilt, diffed with hashed build-asset tags stripped) confirming all 6 pages render identical meta tags, JSON-LD schema, and body content. Spot-checked live in the browser: archive grid, detail page, FAQ accordion, header dropdown, and 404 on an unknown slug all work correctly.

**Files:** src/lib/service-areas-data.ts, src/app/areas/[slug]/page.tsx, src/app/areas/page.tsx, src/components/ServiceAreaTemplate.tsx, src/lib/schema-business.ts, src/components/Header.tsx, src/components/Footer.tsx, src/components/sections/ServiceAreas.tsx, src/app/sitemap.ts

**Status:** ✅ Complete

---

## 2026-10-29 — 11:36

Added a surrounding-areas callout and CTA to the homepage service areas section: text telling visitors who don't see their city in the 6-city list which surrounding areas (Alvarado, Mansfield, Godley, Fort Worth) are also served, derived from BUSINESS.serviceAreas so it can't drift from the dedicated area pages, plus a 'Get In Touch' button wired to the existing ModalCTA/InspectionModal flow. Added a visible circular drag handle (brand-aqua circle with a left/right chevron icon) to the before/after project photo slider, centered on the divider line — purely visual and pointer-events-none like the existing divider, so the underlying range input still owns all drag/keyboard/touch interaction. Also pulled two Google Business Profile support call summaries from Granola (Oct 28 and Oct 29) into docs/google-business-profile-support.md as a reference log for the ongoing post-rejection issue with 41 Roofing's GBP listing, leaving out an unrelated client's (Tar River Air) verification issue that came up on the same call. Verified all three changes with tsc/eslint and live in the browser (homepage CTA opens the inspection modal; slider handle renders centered and drags correctly on the Burleson remodel project page). Committed and pushed.

**Files:** src/components/sections/ServiceAreas.tsx, src/components/projects/BeforeAfterSlider.tsx, docs/google-business-profile-support.md

**Status:** ✅ Complete

---

## 2026-10-30 — 15:52

Bumped the projects map's initial zoom from 8 to 10 so it frames the actual project cluster near Burleson instead of the entire DFW metroplex (minZoom/maxZoom bounds left unchanged). Uncommented the homepage Projects section per user request, then replaced its fake Unsplash placeholder data entirely with real, live WorkPress project data (same getProjects() source as /projects), matching a new layout: the single most-recent project expanded full-height in a left column using ProjectCard's new 'featured' prop (stretches the image to fill height instead of a fixed aspect ratio, archive-grid behavior unchanged since featured defaults to false), and the next 3 most-recent as thumbnail-left/text-right list cards in a right column via a new ProjectListCard component. Also did a full audit of commented-out sections across the codebase for the user and cleaned up docs/revisit.md to drop entries that had gone stale (Services section rewrite, ServiceAreas CTA resolution, Privacy/Terms pages, non-functional forms, service-area schema, and eventually the homepage Projects placeholder-data note once that got replaced with real data) and fixed stale file-path references in the remaining entries. Verified every change with tsc/eslint and live in the browser (map framing, real project cards rendering and linking correctly, archive page grid unaffected). Committed and pushed in two pushes.

**Files:** src/components/ServiceAreaMap.tsx, src/app/page.tsx, src/components/sections/Projects.tsx, src/components/projects/ProjectCard.tsx, src/components/projects/ProjectListCard.tsx, docs/revisit.md

**Status:** ✅ Complete

---

---

## 2026-11-16 — 22:43

Projects page and site-wide standards pass. /projects hero now has the title on the left and the Mapbox map on the right in a 16:9 box (map section below the filter removed; map height now fills its container; attribution collapsed to the compact info icon, logo kept per Mapbox terms). Containers standardized to max-w-[1440px] (39 classes changed from 1400px). Type scale moved to multiples of 7px (theme block in globals.css resets Tailwind sizes; every size class mapped to the nearest step; body default 14px). A blanket text-sm to text-base change was tried and reverted by comparing against the last commit; kept as text-sm: CTA buttons (17), hero QuoteForm (also affects the sidebar variant), hero trust strip, Built on Trust rating line and Read More Reviews, and ReviewCard name/date/source. Project detail pages now follow tag rules: before + after shows the slider, after only shows the first after photo alone with no "After" label (new AfterPhoto component) and it is not repeated in the gallery, before only shows no hero and keeps before photos in the gallery. Display only; no project data changed and GBP posting is unaffected. Rule documented in CLAUDE.md.

**Files:** src/app/projects/page.tsx, src/components/ServiceAreaMap.tsx, src/app/globals.css, src/lib/workpress-api.ts, src/app/[city]/[slug]/page.tsx, src/components/projects/AfterPhoto.tsx (new), src/components/QuoteForm.tsx, src/components/ReviewCard.tsx, src/components/sections/Hero.tsx, src/components/sections/Reviews.tsx, many components (size class swaps), CLAUDE.md. **Open:** pages not checked in a browser (CTA, header and badge wrapping); tsc clean.

## 2026-11-29 — 01:57

WorkPress ping receiver update (branch feature/workpress-ping, commit 3ad1e99).

**Changes**
- src/app/api/revalidate now accepts { type: 'settings' } as well as { city, slug }, and refreshes the whole site (revalidatePath('/', 'layout') and the sitemap).

**Verified:** tested on a local copy with stand-in data: home, projects list and project pages showed new data after the ping; a wrong token was rejected. Type check passed.

Outage note: the site was down while the Vercel team was paused (from 2026-11-27, Hobby CPU limit). It loaded again (HTTP 200) after the upgrade to Pro.

**Files:** src/app/api/revalidate/route.ts

**Status:** In Progress (committed on a branch, not pushed or live)
**Next Steps:** Merge and deploy feature/workpress-ping after the WorkPress caching branch is live, then test a project edit and a settings change on the live site (confirms the webhook is registered and the secret matches)

---

## 2026-12-03 — 07:54

Google rating and reviews now come from WorkVo (/api/public/organizations/{id}/reviews) instead of calling Google directly. WorkVo asks Google every 2 days and serves the saved copy (place ID and include-review-text set on this client's page in the WorkVo admin). Same data shape, so no component changes. Verified: build passes; built homepage shows 4.9 stars / 76 reviews and the review cards. GOOGLE_PLACES_API_KEY is no longer used by this site.

**Files:** src/lib/google-reviews.ts

**Status:** ✅ Complete
**Next Steps:** Remove GOOGLE_PLACES_API_KEY from Vercel, then delete the 41 Roofing Google Cloud project

---

## 2026-12-03 — 07:56

Removed GOOGLE_PLACES_API_KEY from this project's Vercel production settings (confirmed: only GOOGLE_PLACE_ID remains, unused). The live site shows the rating from WorkVo, so nothing here calls Google any more. The key was not revoked at Google; it goes away when the Google Cloud project is deleted.

**Status:** ✅ Complete
**Next Steps:** Delete this site's Google Cloud project once confirmed no longer needed

---

## 2026-12-03 — 07:59

Shut down this site's old Google Cloud project (it only held the Places key, now unused). Google keeps it for 30 days and deletes it after Jan 2, 2027; it can be restored until then. Site checked afterward: loads and still shows the rating from WorkVo.

**Status:** ✅ Complete

---

## 2026-12-03 — 08:29

Stretched the WorkVo data refresh timers from 1 to 5 minutes (project pages 1 hour) to 5 hours (18,000 s). Why: WorkVo now pings this site the moment anything changes, so the timers only need to be a safety net, and every refresh costs server time on Vercel. Build passes; pages show a 5h revalidate. If a ping is ever missed, content can lag up to 5 hours.

**Status:** ✅ Complete

---

## 2026-12-08 — 20:52

GBP optimization from docs/gbp-optimization-checklist.md (work done 2026-12-03, Google edits verified published 2026-12-07). Website: footer 'Visit Us on Google' now uses the permanent Maps CID link instead of the share.google short link, added a 'Write a Google Review' link, new src/lib/gbp.ts holds both (commit 00238dc; first build failed fetching the Montserrat Google font, rebuilt with e3c9a75). Made (817) 887-9200 the main phone sitewide (header, hero, contact, next steps, mobile bar, emergency tarping, footer, privacy, terms, schema, llms.txt); 266-9433 kept as 'Alternate' in footer and legal pages (commit 2eb6749, confirmed live). Google Business Profile (edited in Chrome): replaced the business description; removed HVAC contractor and Asphalt contractor categories; service area now 20 cities (removed Anna, Valley View, Sanger and 8 counties; added Crowley, Keller, Alvarado, Godley, Kennedale, Everman, Forest Hill, Grand Prairie, Midlothian, Venus, Edgecliff Village); added services Roof installation, Roof repair, Gutter cleaning, Roof repair for storm & wind damage, Roof replacement, Emergency tarping, Commercial roofing; wrote descriptions for every Roofing contractor service except 24/7 Emergency Service. NEEDS ATTENTION: on 2026-12-07 the profile's website field is 'Not set' with the notice 'Your website was updated by Google' (previous value https://www.41roofing.com/). We did not edit that field; cause unknown.

**Files:** src/lib/gbp.ts, src/components/Footer.tsx, src/components/Header.tsx, src/components/MobileBottomBar.tsx, src/components/sections/Hero.tsx, src/components/sections/Contact.tsx, src/components/sections/NextSteps.tsx, src/app/services/emergency-tarping/page.tsx, src/app/privacy-policy/page.tsx, src/app/terms-and-conditions/page.tsx, src/lib/schema-business.ts, public/llms.txt

**Status:** ✅ Complete (website link on Google needs restoring)
**Next Steps:** Restore the website URL on the Google profile. Ask Brandi: Saturday hours, 24/7 vs same-day emergency, holiday hours, keep flooring/remodeling/fence work, whether WhatsApp stays on 266-9433. Then add Facebook to schema sameAs and align areaServed with the Google list.

---

## 2026-12-07 — Project page photo rules

Driven by CompanyCam tags. Full reference: `WorkVo/docs/PHOTO_TAGS.md`.

- Gallery shows only `gallery`-tagged CompanyCam photos (none = no gallery). Manual uploads always show (c1cde85, 10d6858).
- New `before_after` type ("Before and After" combined image) takes the top spot over the slider or after photo; extras go in the gallery (2e5d2e4).
- Top photos keep their own shape instead of 16:9, capped at 80vh; in the slider the after photo sets the shape (2e5d2e4).
- Checked on the live site: gallery counts on five projects, and the Grandview kitchen page shows the combined image with two more in its gallery.

**Files:** src/lib/workpress-api.ts, src/lib/workpress-types.ts, src/app/[city]/[slug]/page.tsx, src/components/projects/AfterPhoto.tsx, src/components/projects/BeforeAfterSlider.tsx, CLAUDE.md

**Status:** ✅ Live

---

## 2026-12-08 — 21:54

Restored https://www.41roofing.com/ on the Google Business Profile; Google published it (checked 2026-12-07). Vercel firewall check: 1.3k requests from Google's own network in the past 30 days were all allowed, none challenged or denied, so the security checkpoint is not why Google removed the link. Likely cause (not confirmed by Google): the site was down while the Vercel team was paused from 2026-11-27. ACR's profile lost its website link too; acrrepairair.com is currently not resolving (Vercel DNS zone off, no records, domain pendingTransfer), so its link was not restored.

**Status:** ✅ Complete
**Next Steps:** Fix ACR DNS before restoring its Google website link; confirm who started the ACR domain transfer.

---

---

## 2026-12-10

Service pages: added "In Crowley, Burleson, Cleburne & Surrounding Areas" as a smaller span inside the hero H1 (ServicePageTemplate, /services/roofing, /services/restoration). Added "Crowley, TX" about four times per page to the body copy of all 8 service detail pages and "Burleson and surrounding areas" once per page. Added a note about the placement to each docs/service-research/*.md.

**Files:** src/components/ServicePageTemplate.tsx, src/app/services/*/page.tsx, docs/service-research/*.md

**Status:** ✅ Complete (not committed or deployed)

---

## 2026-12-10 — Note: Crowley, TX on service pages (requirements)

What every service page needs, so new or rewritten service pages keep it:

- **Hero H1:** the main title stays as is, followed by a smaller `<span>` inside the same `<h1>` reading "In Crowley, Burleson, Cleburne & Surrounding Areas". It is set in `ServicePageTemplate.tsx` for the 8 detail pages and by hand in `/services/roofing` and `/services/restoration`. Using "In" (not "Serving") makes the H1 read as one phrase, e.g. "Roof Replacement In Crowley, Burleson, Cleburne & Surrounding Areas".
- **Body copy:** "Crowley, TX" should appear naturally about 3–4 times in the body (intro, a "where we work" sentence, the regional-conditions section). "Burleson and surrounding areas" should appear once.
- **Wording:** reword it for each page. Do not paste the same sentences across services (duplicate service-area copy risk).
- **New pages:** any new service page needs both of the above before it ships.
- **Not done yet:** `/services/roofing` and `/services/restoration` have no body copy beyond the hero paragraph, so they only carry the H1 span and the "Crowley and North Texas" hero line. Cleburne is in the H1 span only, not in the body copy.

**Files:** src/components/ServicePageTemplate.tsx, src/app/services/*/page.tsx, docs/service-research/*.md

**Status:** 📝 Note only

---

## 2026-12-10 — Recent project on service pages

Each service detail page shows the newest published WorkVo project whose `services` tags match the service, directly after the intro paragraphs and before the rest of the content. Nothing renders when no project matches. New `src/components/projects/ServiceProject.tsx`; `ServicePageTemplate.tsx` inserts it after the first child; each page sets `projectMatch` (lowercase fragments matched against project service tags) and `projectLabel`. Today only Roof Replacement has matching projects (newest: synthetic-underlayment-roof-replacement-in-crowley-tx). Tags are free text from WorkVo, so check the fragments if a service page should show a project and doesn't.

**Files:** src/components/projects/ServiceProject.tsx, src/components/ServicePageTemplate.tsx, src/app/services/*/page.tsx

**Status:** ✅ Complete (not committed or deployed)

---

## 2026-12-10 — Related projects on service area pages

`/areas/{city}` pages show up to 3 of the newest published WorkVo projects in that city under the main content and above "Our Services in {city}", as horizontal `ProjectListCard`s under a "Related Projects in {city}" heading. Nothing renders when the city has no projects. Today: Crowley 3, Burleson 2, others none. New `src/components/projects/AreaProjects.tsx`, wired in `ServiceAreaTemplate.tsx`.

**Status:** ✅ Complete (not committed or deployed)

---

## 2026-12-10 — Service page cleanup

Switched the service-page recent project to the horizontal `ProjectListCard`. Removed the inline crew photo (`41-roofing-quad-finished.webp`) from `/services/roof-replacement`, the only inline image on the service pages. Flagged, not fixed: a literal `—` in the JSX text of `interior-exterior-restoration/page.tsx`.

**Status:** ✅ Complete
