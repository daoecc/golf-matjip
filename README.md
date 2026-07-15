# 골프n맛집

골프장 이름을 검색하면 근처 맛집·카페를 찾아주는 앱이에요. 장소를 선택하면 상세 정보와 블로그 리뷰를 볼 수 있고, 네이버 지도로 바로 길찾기까지 연결돼요. 마음에 드는 곳은 찜해서 다시 볼 수 있어요.

## 시작하기

```bash
npm install
npm run dev
```

## 빌드하기

```bash
npm run build
```

## Android 앱으로 빌드하기

이 프로젝트는 [Capacitor](https://capacitorjs.com/)로 웹앱을 Android 네이티브 앱으로 감싸요.

```bash
npm run build
npx cap sync android
```

이후 `android/` 폴더를 Android Studio로 열어 직접 빌드하거나, 이 저장소에 push하면 `.github/workflows/android-release.yml` GitHub Actions 워크플로가 자동으로 서명된 AAB(Android App Bundle)를 빌드해줘요.

## 백엔드

네이버 오픈 API 키를 안전하게 감추기 위한 프록시 서버가 `naver-search-proxy` 프로젝트에 별도로 있어요.

## 법적 문서

- [개인정보처리방침](./docs/privacy-policy.html)
- [서비스 이용약관](./docs/terms-of-service.html)
