import { App as CapacitorApp } from "@capacitor/app";
import { useEffect, useState } from "react";
import FavoritesScreen from "./screens/FavoritesScreen";
import HomeScreen from "./screens/HomeScreen";
import NaverPlaceDetailScreen from "./screens/NaverPlaceDetailScreen";
import NearbySearchScreen from "./screens/NearbySearchScreen";
import type { NaverPlace, NearbySearchMode } from "./types";

type Screen = "home" | "nearbySearch" | "placeDetail" | "favorites";
type PlaceDetailOrigin = "nearbySearch" | "favorites";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [nearbySearchMode, setNearbySearchMode] =
    useState<NearbySearchMode>("golfCourse");
  const [selectedPlace, setSelectedPlace] = useState<NaverPlace | null>(null);
  const [placeDetailOrigin, setPlaceDetailOrigin] =
    useState<PlaceDetailOrigin>("nearbySearch");

  useEffect(() => {
    const listenerPromise = CapacitorApp.addListener("backButton", () => {
      if (screen === "placeDetail") {
        setScreen(placeDetailOrigin);
      } else if (screen === "favorites" || screen === "nearbySearch") {
        setScreen("home");
      } else {
        CapacitorApp.exitApp();
      }
    });

    return () => {
      listenerPromise.then((listener) => listener.remove());
    };
  }, [screen, placeDetailOrigin]);

  const handleOpenNearbySearch = (mode: NearbySearchMode) => {
    setNearbySearchMode(mode);
    setScreen("nearbySearch");
  };

  const handleSelectPlaceFromNearby = (place: NaverPlace) => {
    setSelectedPlace(place);
    setPlaceDetailOrigin("nearbySearch");
    setScreen("placeDetail");
  };

  const handleSelectPlaceFromFavorites = (place: NaverPlace) => {
    setSelectedPlace(place);
    setPlaceDetailOrigin("favorites");
    setScreen("placeDetail");
  };

  if (screen === "placeDetail" && selectedPlace) {
    return (
      <NaverPlaceDetailScreen
        place={selectedPlace}
        onBack={() => setScreen(placeDetailOrigin)}
      />
    );
  }

  if (screen === "favorites") {
    return (
      <FavoritesScreen
        onBack={() => setScreen("home")}
        onSelectPlace={handleSelectPlaceFromFavorites}
      />
    );
  }

  if (screen === "nearbySearch") {
    return (
      <NearbySearchScreen
        mode={nearbySearchMode}
        onBack={() => setScreen("home")}
        onSelectPlace={handleSelectPlaceFromNearby}
      />
    );
  }

  return (
    <HomeScreen
      onOpenNearbySearch={handleOpenNearbySearch}
      onOpenFavorites={() => setScreen("favorites")}
    />
  );
}

export default App;
