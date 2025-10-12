import { Children, useEffect, useRef, useState } from "react";
import "../../node_modules/leaflet/dist/leaflet.css";
import "../../node_modules/leaflet/dist/leaflet.js";
import axios from "axios";

export default function VietnamMap({ children, isClicked }) {
  const currentMap = useRef(null);
  const line = useRef(null);
  const endMarkerRef = useRef(null);
  const startMarkerRef = useRef(null);
  // const [route, setRoute] = useState(null);

  useEffect(() => {
    const redIcon = L.icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
        iconSize: [25, 41], // kích thước icon
        iconAnchor: [12, 41], // điểm neo (góc dưới)
        popupAnchor: [1, -34], // vị trí popup so với icon
        shadowSize: [41, 41], // kích thước bóng
      });
    if (!currentMap.current) {
      currentMap.current = L.map("map", {
        center: [10.767251, 106.685757],
        zoom: 13,
      });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(currentMap.current);
    }
    if (!line.current) {
      line.current = L.polyline([], { color: "blue" }).addTo(
        currentMap.current
      );
    }
    if (!startMarkerRef.current) {
      startMarkerRef.current = L.marker([10.7703223, 106.6939876])
        .addTo(currentMap.current)
        .bindPopup("Here where you'll start");
    }
    if (!endMarkerRef.current) {
      endMarkerRef.current = L.marker([10.7703223, 106.6939876],{icon:redIcon})
        .addTo(currentMap.current)
        .bindPopup("Here where you'll end");
    }
  }, []);
  useEffect(() => {
    if (isClicked != null) {
      axios
        .get(`http://localhost:5000/path/get/${isClicked[1]},${isClicked[0]}`)
        .then((res) => {
          line.current.setLatLngs(res.data);
          endMarkerRef.current.setLatLng([isClicked[1], isClicked[0]]);
        })
        .catch((err) => console.error("Fetch error:", err));
    }
    startMarkerRef.current.openPopup();
    endMarkerRef.current.openPopup();
  }, [isClicked]);

  return (
    <>
      <div id="map">{children}</div>
    </>
  );
}
