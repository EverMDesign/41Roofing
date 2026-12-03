export interface GoogleReview {
  name: string;
  relativePublishTimeDescription: string;
  rating: number;
  text: {
    text: string;
    languageCode: string;
  };
  authorAttribution: {
    displayName: string;
    uri: string;
    photoUri: string;
  };
  publishTime: string;
}

export interface ReviewsData {
  reviews: GoogleReview[];
  rating: number;
  totalReviews: number;
  fetchedAt: string;
}

/**
 * Google rating and reviews for this site. The site never calls Google: WorkVo asks Google every
 * couple of days, saves the answer, and serves it from its public API. Set the Google place ID and
 * "include review text" on this client's page in the WorkVo admin.
 */
const BASE = process.env.NEXT_PUBLIC_DASHBOARD_URL;
const ORG = process.env.NEXT_PUBLIC_CLIENT_ID;

interface WorkVoReviews {
  rating: number | null;
  reviewCount: number | null;
  reviews: GoogleReview[] | null;
  updatedAt: string | null;
}

export async function fetchGoogleReviews(): Promise<ReviewsData | null> {
  if (!BASE || !ORG) {
    console.warn("Missing NEXT_PUBLIC_DASHBOARD_URL or NEXT_PUBLIC_CLIENT_ID");
    return null;
  }

  try {
    const res = await fetch(`${BASE}/api/public/organizations/${ORG}/reviews`, {
      next: { revalidate: 18000 },
    });
    if (!res.ok) return null;

    const data: WorkVoReviews = await res.json();
    if (!data.rating || !data.reviewCount) return null;

    return {
      reviews: data.reviews ?? [],
      rating: data.rating,
      totalReviews: data.reviewCount,
      fetchedAt: data.updatedAt ?? new Date().toISOString(),
    };
  } catch (error) {
    console.error("Failed to fetch Google reviews:", error);
    return null;
  }
}
