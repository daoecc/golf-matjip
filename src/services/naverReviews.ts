import { isNaverSearchConfigured, NAVER_REVIEWS_PROXY_URL } from "../config";
import type { NaverReview } from "../types";

export async function searchNaverReviews(
  query: string,
): Promise<NaverReview[]> {
  if (!isNaverSearchConfigured() || query.trim() === "") {
    return [];
  }

  try {
    const response = await fetch(
      `${NAVER_REVIEWS_PROXY_URL}?query=${encodeURIComponent(query.trim())}`,
    );
    if (!response.ok) return [];

    const data: { items?: NaverReview[] } = await response.json();
    return data.items ?? [];
  } catch {
    return [];
  }
}
