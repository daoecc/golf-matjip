import { useCallback, useState } from "react";
import {
  getFavorites,
  placeKey,
  toggleFavorite as toggleFavoriteStorage,
} from "../services/favorites";
import type { NaverPlace } from "../types";

export function useFavorites() {
  const [favorites, setFavorites] = useState<NaverPlace[]>(() =>
    getFavorites(),
  );

  const toggleFavorite = useCallback((place: NaverPlace) => {
    setFavorites(toggleFavoriteStorage(place));
  }, []);

  const isFavorite = useCallback(
    (place: NaverPlace) =>
      favorites.some((f) => placeKey(f) === placeKey(place)),
    [favorites],
  );

  return { favorites, toggleFavorite, isFavorite };
}
