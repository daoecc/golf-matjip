import type { NaverPlace } from "../types";
import "./NaverPlaceListItem.css";

interface NaverPlaceListItemProps {
  place: NaverPlace;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

function NaverPlaceListItem({
  place,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: NaverPlaceListItemProps) {
  return (
    <li className="place-list-item">
      <button className="place-list-item-main" onClick={onSelect}>
        <span className="place-list-item-icon">📍</span>
        <div className="place-list-item-body">
          <span className="place-list-item-name">{place.name}</span>
          <span className="place-list-item-category">{place.category}</span>
          <span className="place-list-item-address">
            {place.roadAddress || place.address}
          </span>
        </div>
      </button>
      <button
        className={
          isFavorite
            ? "place-list-item-fav place-list-item-fav-active"
            : "place-list-item-fav"
        }
        onClick={onToggleFavorite}
        aria-label={isFavorite ? "찜 해제" : "찜하기"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>
    </li>
  );
}

export default NaverPlaceListItem;
