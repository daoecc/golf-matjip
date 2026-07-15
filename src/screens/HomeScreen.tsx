import { useState } from "react";
import { useFavorites } from "../hooks/useFavorites";
import type { NearbySearchMode } from "../types";
import "./HomeScreen.css";

interface HomeScreenProps {
  onOpenNearbySearch: (mode: NearbySearchMode) => void;
  onOpenFavorites: () => void;
}

const CATEGORY_OPTIONS: { key: NearbySearchMode; label: string; icon: string }[] = [
  { key: "golfCourse", label: "식당", icon: "🍚" },
  { key: "cafe", label: "카페", icon: "☕" },
];

function HomeScreen({ onOpenNearbySearch, onOpenFavorites }: HomeScreenProps) {
  const [category, setCategory] = useState<NearbySearchMode>("golfCourse");
  const { favorites } = useFavorites();

  return (
    <div className="home-screen">
      <div className="home-topbar">
        <button className="home-icon-btn" aria-label="메뉴">
          ☰
        </button>
        <button className="home-icon-btn" aria-label="알림">
          🔔
        </button>
      </div>

      <h1 className="home-title">골프장 맛집 지도</h1>
      <p className="home-subtitle">라운딩 끝나고 진짜 찾아가는 근처 맛집</p>

      <div className="home-search-list">
        <div className="home-category-row">
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.key}
              type="button"
              className={
                option.key === category
                  ? "home-category-btn home-category-btn-active"
                  : "home-category-btn"
              }
              onClick={() => setCategory(option.key)}
            >
              <span aria-hidden>{option.icon}</span> {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="location-trigger-row"
          onClick={() => onOpenNearbySearch(category)}
        >
          <span className="location-trigger-icon">⛳</span>
          <span className="location-trigger-placeholder">
            골프장을 검색해서 근처 맛집을 찾아보세요
          </span>
          <span className="location-trigger-arrow" aria-hidden>
            ›
          </span>
        </button>
      </div>

      <button
        type="button"
        className="home-favorites-banner"
        onClick={onOpenFavorites}
      >
        <span className="home-favorites-banner-icon" aria-hidden>
          ♥
        </span>
        <span className="home-favorites-banner-label">찜 목록 보기</span>
        {favorites.length > 0 && (
          <span className="home-favorites-banner-count">
            {favorites.length}
          </span>
        )}
        <span className="location-trigger-arrow" aria-hidden>
          ›
        </span>
      </button>

      <img
        className="home-promo-banner"
        src={`${import.meta.env.BASE_URL}초록우비.png`}
        alt="기분이 좋아지는 골프 맛집"
      />

      <div className="home-illustration">
        <div className="home-illustration-hill" />
        <div className="home-illustration-ball" />
        <div className="home-illustration-club" />
      </div>
    </div>
  );
}

export default HomeScreen;
