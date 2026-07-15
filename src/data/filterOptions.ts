import type { NearbySearchMode } from "../types";

const NEARBY_SEARCH_CONFIG: Record<
  NearbySearchMode,
  { title: string; icon: string; placeholder: string }
> = {
  golfCourse: {
    title: "골프장 검색",
    icon: "⛳",
    placeholder: "골프장 이름이나 지역을 검색해 보세요",
  },
  cafe: {
    title: "카페 검색",
    icon: "☕",
    placeholder: "카페・디저트를 검색해 보세요",
  },
};

export function getNearbySearchConfig(mode: NearbySearchMode) {
  return NEARBY_SEARCH_CONFIG[mode];
}
