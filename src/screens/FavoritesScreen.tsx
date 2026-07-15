import NaverPlaceListItem from "../components/NaverPlaceListItem";
import { useFavorites } from "../hooks/useFavorites";
import type { NaverPlace } from "../types";
import "./FavoritesScreen.css";

interface FavoritesScreenProps {
  onBack: () => void;
  onSelectPlace: (place: NaverPlace) => void;
}

function FavoritesScreen({ onBack, onSelectPlace }: FavoritesScreenProps) {
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="favorites-screen">
      <div className="favorites-header">
        <button
          className="favorites-back-btn"
          onClick={onBack}
          aria-label="뒤로가기"
        >
          ‹
        </button>
        <h1 className="favorites-title">찜 목록</h1>
        <span className="favorites-count">{favorites.length}</span>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <span className="favorites-empty-emoji">♡</span>
          <p>아직 찜한 맛집이 없어요.</p>
          <p className="favorites-empty-sub">
            마음에 드는 곳을 찜해두면 여기서 모아볼 수 있어요.
          </p>
        </div>
      ) : (
        <ul className="place-list">
          {favorites.map((place) => (
            <NaverPlaceListItem
              key={`${place.name}-${place.roadAddress}-${place.address}`}
              place={place}
              isFavorite={isFavorite(place)}
              onSelect={() => onSelectPlace(place)}
              onToggleFavorite={() => toggleFavorite(place)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavoritesScreen;
