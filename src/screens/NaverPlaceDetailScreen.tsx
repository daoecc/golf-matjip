import { useEffect, useState } from "react";
import { useFavorites } from "../hooks/useFavorites";
import { searchNaverReviews } from "../services/naverReviews";
import type { NaverPlace, NaverReview } from "../types";
import "./NaverPlaceDetailScreen.css";

interface NaverPlaceDetailScreenProps {
  place: NaverPlace;
  onBack: () => void;
}

function NaverPlaceDetailScreen({ place, onBack }: NaverPlaceDetailScreenProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(place);
  const mapQuery = encodeURIComponent(
    `${place.name} ${place.roadAddress || place.address}`,
  );
  const naverMapSearchUrl = `https://map.naver.com/p/search/${mapQuery}`;

  // 좌표가 있으면 네이버지도 앱의 길찾기(자동차) 화면으로 바로 연결해요.
  // 앱이 없으면 browser_fallback_url로 지정한 웹 검색 페이지로 자동 이동해요.
  const naverMapUrl =
    place.lat != null && place.lng != null
      ? `intent://route/car?dlat=${place.lat}&dlng=${place.lng}&dname=${encodeURIComponent(
          place.name,
        )}&appname=com.golfmatjip.app#Intent;scheme=nmap;package=com.nhn.android.nmap;S.browser_fallback_url=${encodeURIComponent(
          naverMapSearchUrl,
        )};end`
      : naverMapSearchUrl;
  const naverMapLinkLabel =
    place.lat != null && place.lng != null
      ? "네이버 지도에서 길찾기"
      : "네이버 지도에서 보기";

  const [reviews, setReviews] = useState<NaverReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setReviewsLoading(true);
    searchNaverReviews(place.name).then((results) => {
      if (cancelled) return;
      setReviews(results);
      setReviewsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [place.name]);

  return (
    <div className="place-detail-screen">
      <div className="place-detail-header">
        <button
          className="place-detail-back-btn"
          onClick={onBack}
          aria-label="뒤로가기"
        >
          ‹
        </button>
        <span className="place-detail-source-badge">네이버 장소검색</span>
      </div>

      <div className="place-detail-body">
        <div className="place-detail-title-row">
          <h1 className="place-detail-name">{place.name}</h1>
          <button
            className={
              favorited
                ? "place-detail-fav place-detail-fav-active"
                : "place-detail-fav"
            }
            onClick={() => toggleFavorite(place)}
            aria-label={favorited ? "찜 해제" : "찜하기"}
          >
            {favorited ? "♥" : "♡"}
          </button>
        </div>
        {place.category && (
          <span className="place-detail-category">{place.category}</span>
        )}

        <div className="place-detail-address-box">
          <div className="place-detail-address-row">
            <span className="place-detail-address-label">도로명</span>
            <span className="place-detail-address-value">
              {place.roadAddress || "정보 없음"}
            </span>
          </div>
          <div className="place-detail-address-row">
            <span className="place-detail-address-label">지번</span>
            <span className="place-detail-address-value">
              {place.address || "정보 없음"}
            </span>
          </div>
        </div>

        <p className="place-detail-note">
          이 장소는 네이버 검색 결과로 제공돼요. 영업시간・메뉴 등 상세 정보는
          네이버 지도에서 확인해 주세요.
        </p>

        <a
          className="place-detail-map-link"
          href={naverMapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {naverMapLinkLabel}
        </a>

        <div className="place-detail-reviews">
          <h2 className="place-detail-reviews-title">블로그 리뷰</h2>
          {reviewsLoading ? (
            <p className="place-detail-reviews-status">리뷰를 불러오는 중이에요...</p>
          ) : reviews.length === 0 ? (
            <p className="place-detail-reviews-status">
              아직 등록된 블로그 리뷰가 없어요.
            </p>
          ) : (
            <ul className="place-detail-review-list">
              {reviews.map((review) => (
                <li key={review.link}>
                  <a
                    className="place-detail-review-item"
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="place-detail-review-title">
                      {review.title}
                    </span>
                    <p className="place-detail-review-desc">
                      {review.description}
                    </p>
                    <span className="place-detail-review-meta">
                      {review.bloggerName} · {review.postDate}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default NaverPlaceDetailScreen;
