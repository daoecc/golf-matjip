# 골프n맛집

골프장 이름을 검색하면 근처 맛집/카페를 찾아주는 React + Vite 웹앱. Capacitor로 감싸서 Android 앱으로 빌드한다.

- 화면: `src/screens/` (Home → NearbySearch → NaverPlaceDetail, Favorites)
- 검색/리뷰: `src/services/naverSearch.ts`, `src/services/naverReviews.ts` — 별도 저장소 `naver-search-proxy`(Vercel)를 통해 네이버 오픈 API를 호출한다. API 키는 프록시 서버에만 있다.
- 찜 기능: `src/services/favorites.ts` — `localStorage`에만 저장, 서버 전송 없음.
- 길찾기: `src/screens/NaverPlaceDetailScreen.tsx` — 좌표(lat/lng)가 있으면 `intent://route/car` 딥링크로 네이버지도 앱 길찾기 연결, 없으면 네이버지도 검색 링크로 대체.
- Android 빌드: Capacitor (`capacitor.config.ts`, `android/`), GitHub Actions(`.github/workflows/android-release.yml`)가 push 시 자동으로 서명된 AAB를 만든다.
