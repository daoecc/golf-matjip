import type { NaverPlace } from "../types";

const STORAGE_KEY = "golf-matjip:favorites";

export function placeKey(place: NaverPlace): string {
  return `${place.name}|${place.roadAddress || place.address}`;
}

export function getFavorites(): NaverPlace[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as NaverPlace[]) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: NaverPlace[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function toggleFavorite(place: NaverPlace): NaverPlace[] {
  const current = getFavorites();
  const exists = current.some((f) => placeKey(f) === placeKey(place));
  const next = exists
    ? current.filter((f) => placeKey(f) !== placeKey(place))
    : [...current, place];
  saveFavorites(next);
  return next;
}
