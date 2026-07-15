import { isNaverSearchConfigured, NAVER_SEARCH_PROXY_URL } from "../config";
import type { NaverPlace } from "../types";

export async function searchNaverPlaces(query: string): Promise<NaverPlace[]> {
  if (!isNaverSearchConfigured() || query.trim() === "") {
    return [];
  }

  try {
    const response = await fetch(
      `${NAVER_SEARCH_PROXY_URL}?query=${encodeURIComponent(query.trim())}`,
    );
    if (!response.ok) return [];

    const data: { items?: NaverPlace[] } = await response.json();
    return data.items ?? [];
  } catch {
    return [];
  }
}
