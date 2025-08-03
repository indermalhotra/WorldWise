import { useNavigate, useSearchParams } from "react-router-dom";
import Styles from "./Map.module.css";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvent,
} from "react-leaflet";
import { useEffect, useState } from "react";
import { useCity } from "../contexts/CityContext";

import Button from "../Component/Button";
import { usePosition } from "../hooks/usePosition";
import { useLngLnt } from "../hooks/useLngLnt";

function Map() {
  const { lat:mapLat, lng:mapLng } = useLngLnt();

  const [position, setPosition] = useState([-25.274399, 133.775131]);

  const { cities } = useCity();

  console.log(useLngLnt(), "kki")

  useEffect(() => {
    if (mapLng && mapLat) {
      setPosition([mapLat, mapLng]);
    }
  }, [mapLat, mapLng]);

  console.log(cities);

  const { getPosition, position: positionClick } = usePosition();

  useEffect(() => {
    positionClick && setPosition(positionClick);
  }, [positionClick]);

  return (
    <div className={Styles.mapContainer}>
      <Button type="position" onClick={getPosition}>
        Get own position
      </Button>

      <MapContainer
        center={position}
        zoom={6}
        scrollWheelZoom={false}
        className={Styles.map}
      >
        <MapCenter position={position} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
            <Popup>
              <span>
                <b>{city.cityName}</b>
              </span>
              <span>{city.notes}</span>
            </Popup>
          </Marker>
        ))}
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function MapCenter({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}

function DetectClick() {
  const navigate = useNavigate();
  useMapEvent({
    click: (e) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      console.log(`Navigating to /form?lat=${lat}&lng=${lng}`);
      navigate(`form?lat=${lat}&lng=${lng}`);
    },
  });
  return null;
}

export default Map;
