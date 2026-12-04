/**
 * Google Business Profile links — the single source for every GBP link on the site.
 * The CID and Place ID are stable for a profile; the rating itself comes from WorkVo (google-reviews.ts).
 */
export const GBP = {
  placeId: "ChIJHZxIl5lrToYRPRl3F9XsGV4",
  /** Public profile (Maps CID link, a stable entity id; not a share.google short link). */
  profileUrl: "https://maps.google.com/?cid=6780711113948862781",
  /** Opens the "write a review" dialog. */
  writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJHZxIl5lrToYRPRl3F9XsGV4",
} as const;
