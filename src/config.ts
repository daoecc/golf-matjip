export const NAVER_SEARCH_PROXY_URL =
  "https://naver-search-proxy-tan.vercel.app/api/search";

export const NAVER_REVIEWS_PROXY_URL =
  "https://naver-search-proxy-tan.vercel.app/api/reviews";

export function isNaverSearchConfigured(): boolean {
  return !NAVER_SEARCH_PROXY_URL.includes("YOUR-PROJECT");
}
