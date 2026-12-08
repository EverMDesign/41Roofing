@AGENTS.md

## Project page photos: before/after display (41 Roofing only)

Changed 2026-11-16. Project detail pages (`src/app/[city]/[slug]/page.tsx`) choose the top-of-page image from the WorkPress photo tags (`photo.type`: `before`, `after`, or untagged). The logic lives in `getBeforeAfterPhotos()` in `src/lib/workpress-api.ts`:

| Tags on the project | Top of page |
|---|---|
| `before_after` (CompanyCam "Before and After" tag: one combined image) | the first one by itself, overriding the rows below; extras go in the gallery |
| before + after | `BeforeAfterSlider` (first before, first after) |
| after only | `AfterPhoto`: the first after photo by itself, with no "After" label |
| before only or neither | nothing |

Gallery (changed 2026-12-07): CompanyCam photos show only when tagged `gallery` (none tagged = no gallery). Manual uploads (ImageKit URLs) always show, including a before upload that has no after.

Top photos keep their own shape (no fixed 16:9), capped at 80vh. In the slider the after photo sets the shape.

- No project data was edited. Existing projects pick up the new behavior automatically from their current tags.
- Before this change the slider required both tags, and an after-only project showed no hero image (its after photo sat in the gallery).
- This is display only. It does not change which photos WorkPress sends to Google Business Profile, so after photos still go to GBP as before (see `docs/google-business-profile-support.md`).
- Files: `getBeforeAfterPhotos()` (`src/lib/workpress-api.ts`), `src/components/projects/AfterPhoto.tsx` (new), `src/components/projects/BeforeAfterSlider.tsx`, `src/app/[city]/[slug]/page.tsx`.
