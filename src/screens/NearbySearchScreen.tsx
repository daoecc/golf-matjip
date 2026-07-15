import { useEffect, useState } from "react";
import NaverPlaceListItem from "../components/NaverPlaceListItem";
import { isNaverSearchConfigured } from "../config";
import { getNearbySearchConfig } from "../data/filterOptions";
import { useFavorites } from "../hooks/useFavorites";
import { searchNaverPlaces } from "../services/naverSearch";
import type { NaverPlace, NearbySearchMode } from "../types";
import "./NearbySearchScreen.css";

interface NearbySearchScreenProps {
  mode: NearbySearchMode;
  onBack: () => void;
  onSelectPlace: (place: NaverPlace) => void;
}

function buildNaverQuery(mode: NearbySearchMode, query: string): string {
  const trimmed = query.trim();
  if (trimmed === "") return "";
  return mode === "cafe" ? `${trimmed} 카페` : `${trimmed} 맛집`;
}

function NearbySearchScreen({
  mode,
  onBack,
  onSelectPlace,
}: NearbySearchScreenProps) {
  const [query, setQuery] = useState("");
  const [places, setPlaces] = useState<NaverPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const config = getNearbySearchConfig(mode);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === "") {
      setPlaces([]);
      setSearched(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(() => {
      searchNaverPlaces(buildNaverQuery(mode, trimmed)).then((results) => {
        if (cancelled) return;
        setPlaces(results);
        setLoading(false);
        setSearched(true);
      });
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [mode, query]);

  return (
    <div className="nearby-screen">
      <div className="nearby-header">
        <button
          className="nearby-back-btn"
          onClick={onBack}
          aria-label="뒤로가기"
        >
          ‹
        </button>
        <div className="nearby-search-box">
          <span className="nearby-search-icon">{config.icon}</span>
          <input
            className="nearby-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={config.placeholder}
            autoFocus
          />
        </div>
      </div>

      {!isNaverSearchConfigured() ? (
        <div className="nearby-empty">
          <span className="nearby-empty-emoji">⛳</span>
          <p>검색 서비스를 준비 중이에요.</p>
        </div>
      ) : query.trim() === "" ? (
        <div className="nearby-empty">
          <span className="nearby-empty-emoji">{config.icon}</span>
          <p>{config.placeholder}</p>
        </div>
      ) : loading ? (
        <div className="nearby-empty">
          <span className="nearby-empty-emoji">⛳</span>
          <p>전국 맛집을 찾고 있어요...</p>
        </div>
      ) : places.length === 0 && searched ? (
        <div className="nearby-empty">
          <span className="nearby-empty-emoji">⛳</span>
          <p>조건에 맞는 맛집을 찾지 못했어요.</p>
        </div>
      ) : (
        <>
          <p className="nearby-count-label">전국 맛집 {places.length}곳</p>
          <ul className="place-list">
            {places.map((place) => (
              <NaverPlaceListItem
                key={`${place.name}-${place.roadAddress}-${place.address}`}
                place={place}
                isFavorite={isFavorite(place)}
                onSelect={() => onSelectPlace(place)}
                onToggleFavorite={() => toggleFavorite(place)}
              />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default NearbySearchScreen;
