
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Map as MapLibreMap,
  Marker,
  Popup,
  NavigationControl,
  setWorkerUrl
} from "maplibre-gl";

import { Place } from "@/types/place";

interface AtlasMapProps {
  places: Place[];
  selectedPlace: Place;
  onSelect: (place: Place) => void;
  focusRequest: number;
}

const categoryIcons: Record<string, string> = {
  Beaches: "🏖️",
  Religious: "🛕",
  Heritage: "🏛️",
  "Parks & Nature": "🌳",
  Museums: "🏺",
  "Science & Learning": "🔭",
  "Memorials & Landmarks": "🏆",
  "Markets & Shopping": "🛍️"
};

interface PlaceMarker {
  id: string;
  marker: Marker;
  element: HTMLDivElement;
}

function addGCCBoundaryLayers(map: MapLibreMap) {
  // GCC boundary
  if (!map.getSource("gcc-region-source")) {
    map.addSource("gcc-region-source", {
      type: "geojson",
      data: "/geojson/gcc-region.geojson"
    });

    map.addLayer({
      id: "gcc-region-fill",
      type: "fill",
      source: "gcc-region-source",
      paint: {
        "fill-color": "#f65c5c",
        "fill-opacity": 0.04
      }
    });

    map.addLayer({
      id: "gcc-region-line",
      type: "line",
      source: "gcc-region-source",
      paint: {
        "line-color": "#f65c5c",
        "line-width": 4
      }
    });
  }

  // GCC zones
  if (!map.getSource("gcc-zones-source")) {
    map.addSource("gcc-zones-source", {
      type: "geojson",
      data: "/geojson/gcc-zones.geojson"
    });

    map.addLayer({
      id: "gcc-zones-line",
      type: "line",
      source: "gcc-zones-source",
      paint: {
        "line-color": "#ebde25",
        "line-width": 2
      }
    });
  }

  // GCC wards
  if (!map.getSource("gcc-wards-source")) {
    map.addSource("gcc-wards-source", {
      type: "geojson",
      data: "/geojson/gcc-wards.geojson"
    });

    map.addLayer({
      id: "gcc-wards-line",
      type: "line",
      source: "gcc-wards-source",
      paint: {
        "line-color": "#64748b",
        "line-width": 0.8
      }
    });
  }
}
// metro part
function addMetroLayers(map: MapLibreMap) {
  // Operational Metro
  if (!map.getSource("metro-operational-source")) {
    map.addSource("metro-operational-source", {
      type: "geojson",
      data: "/geojson/chennai-metro-operational.geojson"
    });

    map.addLayer({
      id: "metro-operational-line",
      type: "line",
      source: "metro-operational-source",
      layout: {
        visibility: "visible",
        "line-cap": "round",
        "line-join": "round"
      },
      paint: {
        "line-color": [
          "coalesce",
          ["get", "colour"],
          "#3281c4"
        ],
        "line-width": 4,
        "line-opacity": 0.95
      }
    });
  }

  // Metro under construction
  if (!map.getSource("metro-construction-source")) {
    map.addSource("metro-construction-source", {
      type: "geojson",
      data: "/geojson/chennai-metro-construction.geojson"
    });

    map.addLayer({
      id: "metro-construction-line",
      type: "line",
      source: "metro-construction-source",
      layout: {
        visibility: "visible",
        "line-cap": "round",
        "line-join": "round"
      },
      paint: {
        "line-color": [
          "coalesce",
          ["get", "colour"],
          "#e879f9"
        ],
        "line-width": 3.5,
        "line-dasharray": [2, 2],
        "line-opacity": 0.9
      }
    });
  }

  // Proposed Metro
  if (!map.getSource("metro-planned-source")) {
    map.addSource("metro-planned-source", {
      type: "geojson",
      data: "/geojson/chennai-metro-planned.geojson"
    });

    map.addLayer({
      id: "metro-planned-line",
      type: "line",
      source: "metro-planned-source",
      layout: {
        visibility: "none",
        "line-cap": "round",
        "line-join": "round"
      },
      paint: {
        "line-color": "#9333ea",
        "line-width": 3,
        "line-dasharray": [1, 2],
        "line-opacity": 0.9
      }
    });
  }
}
// Suburban Railway and MRTS layers
function addRailwayLayers(map: MapLibreMap) {
  // Chennai Suburban Railway
  if (!map.getSource("suburban-railway-source")) {
    map.addSource("suburban-railway-source", {
      type: "geojson",
      data: "/geojson/chennai-suburban.geojson"
    });

    map.addLayer({
      id: "suburban-railway-line",
      type: "line",
      source: "suburban-railway-source",
      layout: {
        visibility: "visible",
        "line-cap": "round",
        "line-join": "round"
      },
      paint: {
        "line-color": "#16a34a",
        "line-width": 3,
        "line-opacity": 0.95
      }
    });
  }

  // Chennai MRTS
  if (!map.getSource("mrts-railway-source")) {
    map.addSource("mrts-railway-source", {
      type: "geojson",
      data: "/geojson/chennai-mrts.geojson"
    });

    map.addLayer({
      id: "mrts-railway-line",
      type: "line",
      source: "mrts-railway-source",
      layout: {
        visibility: "visible",
        "line-cap": "round",
        "line-join": "round"
      },
      paint: {
        "line-color": "#ea580c",
        "line-width": 3.5,
        "line-opacity": 0.95
      }
    });
  }
}

// Add 3D building layer.
function add3DBuildings(map: MapLibreMap) {
  const style = map.getStyle();

  if (map.getLayer("3d-buildings")) return;

  if (!style.sources?.openmaptiles) {
    console.warn("OpenMapTiles source not found in current style.");
    return;
  }

  const labelLayer = style.layers?.find(
    (layer) =>
      layer.type === "symbol" &&
      "text-field" in (layer.layout || {})
  );

  map.addLayer(
    {
      id: "3d-buildings",
      source: "openmaptiles",
      "source-layer": "building",
      type: "fill-extrusion",
      minzoom: 15,
      filter: ["==", "extrude", "true"],
      paint: {
        "fill-extrusion-color": "#b8c4d2",
        "fill-extrusion-height": [
          "interpolate",
          ["linear"],
          ["zoom"],
          15,
          0,
          15.5,
          ["get", "height"]
        ],
        "fill-extrusion-base": [
          "interpolate",
          ["linear"],
          ["zoom"],
          15,
          0,
          15.5,
          ["get", "min_height"]
        ],
        "fill-extrusion-opacity": 0.85
      }
    },
    labelLayer?.id
  );
}

export default function AtlasMap({
  places,
  selectedPlace,
  onSelect,
  focusRequest
}: AtlasMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<PlaceMarker[]>([]);

  const [mapReady, setMapReady] = useState(false);
  const [showGCC, setShowGCC] = useState(true);
  const [showZones, setShowZones] = useState(false);
  const [showWards, setShowWards] = useState(false);
  const [showMetroOperational, setShowMetroOperational] = useState(false);
  const [showMetroConstruction, setShowMetroConstruction] = useState(false);
  const [showMetroPlanned, setShowMetroPlanned] = useState(false);
  const [showPlannedNotice, setShowPlannedNotice] = useState(false);
  const [showSuburban, setShowSuburban] = useState(false);
  const [showMRTS, setShowMRTS] = useState(false);
  const [isSatellite, setIsSatellite] = useState(false);
  const [is3D, setIs3D] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_MAPTILER_KEY;

  const streetsStyle =
    `https://api.maptiler.com/maps/streets-v2/style.json?key=${apiKey}`;

  const satelliteStyle =
    `https://api.maptiler.com/maps/satellite/style.json?key=${apiKey}`;

  // Initialize MapLibre once.
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    if (!apiKey) {
      console.error("MapTiler API key is missing.");
      return;
    }

    setWorkerUrl("/maplibre-gl-worker.mjs");

    const map = new MapLibreMap({
      container: mapContainerRef.current,
      style: streetsStyle,
      center: [80.2707, 13.0827],
      zoom: 12,
      pitch: 0,
      bearing: 0,
      attributionControl: {
        compact: true
      }
    });

    mapRef.current = map;

    const navigationControl = new NavigationControl({
       visualizePitch: true
    });

    map.addControl(navigationControl, "top-right");

     // Prevent navigation-control clicks from reaching the map canvas.
    const navButtons = map
     .getContainer()
     .querySelectorAll(".maplibregl-ctrl-top-right button");

    navButtons.forEach((button) => {
      ["click", "mousedown", "dblclick"].forEach((eventName) => {
         button.addEventListener(eventName, (event) => {
         event.stopPropagation();
       });
     });
   });

    map.on("load", () => {
      addGCCBoundaryLayers(map);
      addMetroLayers(map);
      addRailwayLayers(map);
      setMapReady(true);
    });

    return () => {
      markersRef.current.forEach(({ marker }) => marker.remove());
      markersRef.current = [];

      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, []);

  // Switch between Streets and Satellite.
  useEffect(() => {
  const map = mapRef.current;

  if (!map || !mapReady || !map.isStyleLoaded()) return;

  const visibility = [
    ["gcc-region-fill", showGCC],
    ["gcc-region-line", showGCC],
    ["gcc-zones-line", showZones],
    ["gcc-wards-line", showWards],

    ["metro-operational-line", showMetroOperational],
    ["metro-construction-line", showMetroConstruction],
    ["metro-planned-line", showMetroPlanned],
    ["suburban-railway-line", showSuburban],
    ["mrts-railway-line", showMRTS]
  ] as const;

  visibility.forEach(([layerId, visible]) => {
    if (map.getLayer(layerId)) {
      map.setLayoutProperty(
        layerId,
        "visibility",
        visible ? "visible" : "none"
      );
    }
  });
 }, [mapReady, showGCC, showZones, showWards,showMetroOperational, showMetroConstruction, showMetroPlanned, showSuburban, showMRTS]);
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady) return;

    const nextStyle = isSatellite ? satelliteStyle : streetsStyle;

    map.setStyle(nextStyle);

    map.once("style.load", () => {
      addGCCBoundaryLayers(map);
      addMetroLayers(map);
      addRailwayLayers(map);

      if (!isSatellite && is3D) {
        add3DBuildings(map);
        map.setPitch(60);
      } else {
        map.setPitch(is3D ? 60 : 0);
      }
      // Restore GCC visibility
       const gccVisibility = [
       ["gcc-region-fill", showGCC],
       ["gcc-region-line", showGCC],
       ["gcc-zones-line", showZones],
       ["gcc-wards-line", showWards]
      ] as const;

      gccVisibility.forEach(([id, visible]) => {
         if (map.getLayer(id)) {
            map.setLayoutProperty(
             id,
             "visibility",
             visible ? "visible" : "none"
           );
         }
       });

         // Restore Metro visibility
         const metroVisibility = [
            ["metro-operational-line", showMetroOperational],
            ["metro-construction-line", showMetroConstruction],
            ["metro-planned-line", showMetroPlanned],
            ["suburban-railway-line", showSuburban],
            ["mrts-railway-line", showMRTS]
          ] as const;

         metroVisibility.forEach(([id, visible]) => {
            if (map.getLayer(id)) {
              map.setLayoutProperty(
                id,
                "visibility",
                visible ? "visible" : "none"
              );
            }
          });
      });    
  }, [isSatellite, mapReady]);

  // Enable or disable 3D buildings.
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady) return;

    if (isSatellite) {
      map.setPitch(is3D ? 60 : 0);
      return;
    }

    if (is3D) {
      if (map.isStyleLoaded()) {
        add3DBuildings(map);
      } else {
        map.once("style.load", () => add3DBuildings(map));
      }

      map.setPitch(60);
      map.setZoom(Math.max(map.getZoom(), 15.5));
    } else {
      if (map.getLayer("3d-buildings")) {
        map.removeLayer("3d-buildings");
      }

      map.setPitch(0);
    }
  }, [is3D, isSatellite, mapReady]);

  // Add and update place markers.
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady) return;

    markersRef.current.forEach(({ marker }) => marker.remove());
    markersRef.current = [];

    places.forEach((place) => {
      const element = document.createElement("div");

      const emoji = categoryIcons[place.category] || "📍";
      const isSelected = selectedPlace.id === place.id;

      element.className = `atlas-marker ${isSelected ? "selected" : ""}`;
      element.textContent = emoji;
      element.title = place.name;

      element.style.width = "40px";
      element.style.height = "40px";
      element.style.display = "flex";
      element.style.alignItems = "center";
      element.style.justifyContent = "center";
      element.style.fontSize = "23px";
      element.style.cursor = "pointer";

      const popupContent = document.createElement("div");

      const title = document.createElement("strong");
      title.textContent = place.name;

      const area = document.createElement("div");
      area.textContent = place.area;

      popupContent.appendChild(title);
      popupContent.appendChild(area);

      const popup = new Popup({
        offset: 24,
        closeButton: true
      }).setDOMContent(popupContent);

      const marker = new Marker({
        element,
        anchor: "center"
      })
        .setLngLat([place.longitude, place.latitude])
        .setPopup(popup)
        .addTo(map);

      element.addEventListener("click", () => {
        onSelect(place);
      });

      markersRef.current.push({
        id: place.id,
        marker,
        element
      });
    });

    return () => {
      markersRef.current.forEach(({ marker }) => marker.remove());
      markersRef.current = [];
    };
  }, [places, selectedPlace.id, mapReady, onSelect]);

  // Focus selected place.
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapReady) return;

    map.flyTo({
      center: [selectedPlace.longitude, selectedPlace.latitude],
      zoom: Math.max(map.getZoom(), 15),
      pitch: map.getPitch(),
      bearing: map.getBearing(),
      duration: 1200,
      essential: true
    });
  }, [selectedPlace, focusRequest, mapReady]);
  
  // Zoom to the available proposed Metro segment.
  const zoomToPlannedMetro = () => {
      const map = mapRef.current;

      if (!map || !mapReady) return;

      map.fitBounds(
        [
          [79.9513475, 12.9704442],
          [79.9513877, 12.9705443]
        ],
        {
          padding: 120,
          maxZoom: 17,
          duration: 1500
        }
      );
    };

 

  return (
    <div className="atlas-map-wrapper">
      <div
        ref={mapContainerRef}
        className="atlas-map"
        aria-label="Chennai Interactive Atlas map"
      />

      {mapReady && (
        <div className="atlas-map-tools">
          <button
            type="button"
            className={`atlas-map-button ${!isSatellite ? "active" : ""}`}
            onClick={() => setIsSatellite(false)}
          >
            Streets
          </button>
          
          <button
            type="button"
            className={`atlas-map-button ${is3D ? "active" : ""}`}
            onClick={() => setIs3D((value) => !value)}
          >
            {is3D ? "2D View" : "3D View"}
          </button>

          <button
           type="button"
           className={`atlas-map-button ${showGCC ? "active" : ""}`}
           onClick={() => setShowGCC(value => !value)}
          >
           GCC Boundary
          </button>

          <button
             type="button"
             className={`atlas-map-button ${showZones ? "active" : ""}`}
             onClick={() => setShowZones(value => !value)}
          >
             Zones
          </button>

          <button
            type="button"
            className={`atlas-map-button ${showWards ? "active" : ""}`}
            onClick={() => setShowWards(value => !value)}
          >
             Wards
          </button> 
          
          <button
            type="button"
            className={`atlas-map-button ${showMetroOperational ? "active" : ""}`}
            onClick={() => setShowMetroOperational(value => !value)}
          >
            Metro Operational
          </button>

          <button
            type="button"
            className={`atlas-map-button ${showMetroConstruction ? "active" : ""}`}
            onClick={() => setShowMetroConstruction(value => !value)}
          >
            Metro Construction
          </button>

          <div className="metro-planned-control">
            <button
              type="button"
              className={`atlas-map-button ${showMetroPlanned ? "active" : ""}`}
              onClick={() => {
                const nextValue = !showMetroPlanned;

                setShowMetroPlanned(nextValue);
                setShowPlannedNotice(nextValue);

                if (nextValue) {
                  zoomToPlannedMetro();
                }
              }}
            >
              Metro Planned
            </button>

            {showPlannedNotice && (
              <div className="metro-planned-notice">
                <strong>Proposed Metro Extension</strong>
                <p>
                  Only a short proposed route segment is currently available.
                  The map is zoomed to its two recorded coordinates.
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            className={`atlas-map-button ${showSuburban ? "active" : ""}`}
            onClick={() => setShowSuburban(value => !value)}
          >
            Suburban Railway
          </button>

          <button
            type="button"
            className={`atlas-map-button ${showMRTS ? "active" : ""}`}
            onClick={() => setShowMRTS(value => !value)}
          >
            MRTS
          </button>

          <button
            type="button"
            className={`atlas-map-button ${isSatellite ? "active" : ""}`}
            onClick={() => setIsSatellite(true)}
          >
            Satellite
          </button>

          

        </div>
      )}
    </div>
  );
}
