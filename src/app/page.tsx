"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  MapPin,
  Compass,
  ChevronLeft,
  ChevronRight,
  Layers,
  Map as MapIcon
} from "lucide-react";

import { places } from "@/data/places";
import { Place } from "@/types/place";

const AtlasMap = dynamic(
  () => import("@/components/map/AtlasMap"),
  {
    ssr: false,
    loading: () => (
      <div className="map-loading">Loading Chennai map...</div>
    )
  }
);

const categories = [
  "All Places",
  "Beaches",
  "Religious",
  "Heritage",
  "Parks & Nature",
  "Museums",
  "Science & Learning",
  "Memorials & Landmarks",
  "Markets & Shopping"
];

const categoryIcons: Record<string, string> = {
  "All Places": "🌏",
  "Beaches": "🏖️",
  "Religious": "🛕",
  "Heritage": "🏛️",
  "Parks & Nature": "🌳",
  "Museums": "🏺",
  "Science & Learning": "🔬",
  "Memorials & Landmarks": "🏅",
  "Markets & Shopping": "🛍️"
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Places");
  const [selectedPlace, setSelectedPlace] = useState<Place>(places[0]);
  const [mapFocusRequest, setMapFocusRequest] = useState(0);
  function focusSelectedPlace() {
  setMapFocusRequest((previous) => previous + 1);
  }
  const openGoogleDirections = () => {
  const destination = `${selectedPlace.latitude},${selectedPlace.longitude}`;

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;

  window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
  };

  const openStreetView = () => {
    const url = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${selectedPlace.latitude},${selectedPlace.longitude}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const matchesCategory =
        activeCategory === "All Places" ||
        place.category === activeCategory;

      const matchesSearch =
        place.name.toLowerCase().includes(search.toLowerCase()) ||
        place.area.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);
  
  useEffect(() => {
    if (
      filteredPlaces.length > 0 &&
      !filteredPlaces.some((place) => place.id === selectedPlace.id)
    ) {
      setSelectedPlace(filteredPlaces[0]);
    }
  }, [filteredPlaces, selectedPlace.id]);

  const selectedIndex = filteredPlaces.findIndex(
    (place) => place.id === selectedPlace.id
  );

  function navigatePlace(direction: number) {
    if (filteredPlaces.length === 0) return;

    const currentIndex = Math.max(selectedIndex, 0);
    const nextIndex =
      (currentIndex + direction + filteredPlaces.length) %
      filteredPlaces.length;

    setSelectedPlace(filteredPlaces[nextIndex]);
  }

  return (
    <main className="atlas-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Compass size={25} />
          </div>
          <div>
            <h1>CHENNAI</h1>
            <p>INTERACTIVE ATLAS</p>
          </div>
        </div>

        <div className="sidebar-intro">
          <span className="eyebrow">EXPLORE THE CITY</span>
          <h2>Discover Chennai</h2>
          <p>
            Explore the places, stories and landmarks that shape the city.
          </p>
        </div>

        <div className="category-heading">
          <span>EXPLORE BY CATEGORY</span>
          <span>{filteredPlaces.length}</span>
        </div>

        <div className="category-list">
          {categories.map((category) => {
            const count =
              category === "All Places"
                ? places.length
                : places.filter((place) => place.category === category).length;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`category-button ${
                  activeCategory === category ? "active" : ""
                }`}
              >
                <span className="category-name">
                  <span>{categoryIcons[category]}</span>
                  {category}
                </span>
                <span className="category-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <MapPin size={14} />
          Chennai, Tamil Nadu, India
        </div>
      </aside>

      <section className="map-section">
        <header className="map-header">
          <div className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search places, areas..."
            />
            <kbd></kbd>
          </div>

          <div className="map-header-right">
            <span className="live-dot" />
            <span>INTERACTIVE MAP</span>
          </div>
        </header>

        <div className="map-title">
          <div>
            <span className="eyebrow">CITY EXPLORER / TAMIL NADU</span>
            <h2>Explore the map</h2>
          </div>
          <div className="map-total">
            <Layers size={15} />
            {filteredPlaces.length} places
          </div>
        </div>

        <div className="map-frame">
          {filteredPlaces.length > 0 ? (
            <AtlasMap
              places={filteredPlaces}
              selectedPlace={selectedPlace}
              onSelect={setSelectedPlace}
              focusRequest={mapFocusRequest}
            />
          ) : (
            <div className="empty-map">
              <Search size={28} />
              <h3>No places found</h3>
              <p>Try another search or category.</p>
            </div>
          )}

          <div className="map-caption">
            <MapIcon size={14} />
            <span>CHENNAI CITY MAP</span>
          </div>
        </div>

        <footer className="map-footer">
          <span>CHENNAI INTERACTIVE ATLAS</span>
          <span>Map data-OpenStreetMap contributors</span>
        </footer>
      </section>

      <aside className="story-panel">
        <div className="story-header">
          <span className="eyebrow">PLACE DISCOVERY</span>
          <span className="story-number">
            {filteredPlaces.length > 0 ? selectedIndex + 1 : 0}
            {" / "}
            {filteredPlaces.length}
          </span>
        </div>

        {filteredPlaces.length > 0 ? (
          <>
            <button
               type="button"
               className="place-image place-image-button"
               onClick={focusSelectedPlace}
               aria-label={`Locate ${selectedPlace.name} on map`}
               title="Click to view this place on the map"
            >
              <img
                 src={selectedPlace.image}
                 alt={selectedPlace.name}
              />
              <span className="image-category">
                 {categoryIcons[selectedPlace.category] || "📍"}
                 {" "}{selectedPlace.category}
             </span>

             <span className="image-map-hint">
                 <MapPin size={14} />
                 View on map
             </span>
           </button>


            <div className="place-content">
              <div className="place-location">
                <MapPin size={15} />
                {selectedPlace.area}, Chennai
              </div>

              <h2>{selectedPlace.name}</h2>

              <p className="place-description">
                {selectedPlace.description}
              </p>

              <div className="story-divider" />

              <span className="eyebrow">THE STORY</span>
              <p className="place-story">{selectedPlace.story}</p>

              <div className="place-coordinate">
                <span>LOCATION COORDINATES</span>
                <span>
                  {selectedPlace.latitude.toFixed(4)} N,{" "}
                  {selectedPlace.longitude.toFixed(4)} E
                </span>

                <button
                   type="button"
                   className="view-map-button"
                    onClick={openGoogleDirections}
                >
                   <MapPin size={16} />
                   Get Directions
                   </button>
                   
                   <button
                      type="button"
                      className="view-map-button"
                      onClick={openStreetView}
                     >
                      Street View ↗
                    </button>
            </div>

            <div className="story-navigation">
              <button
                onClick={() => navigatePlace(-1)}
                disabled={filteredPlaces.length < 2}
              >
                <ChevronLeft size={15} />
                Previous
              </button>

              <button
                onClick={() => navigatePlace(1)}
                disabled={filteredPlaces.length < 2}
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
            </div>
          </>
        ) : (
          <div className="empty-story">
            <MapPin size={30} />
            <p>No place selected.</p>
          </div>
        )}
      </aside>

    </main>
  );
}
