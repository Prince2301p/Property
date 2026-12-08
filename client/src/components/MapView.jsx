import { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function MapView({ lat = 23.1925, lng = 72.6345, markers = [], height = '360px', zoom = 13 }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      scrollWheelZoom: false
    }).setView([lat, lng], zoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const points = markers.length > 0 ? markers : [{ lat, lng, title: 'Property Location', subtitle: 'Gandhinagar, Gujarat' }];

    points.forEach((pt) => {
      const marker = L.circleMarker([pt.lat, pt.lng], {
        radius: 10,
        fillColor: '#162344',
        color: '#EB6753',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map);

      if (pt.title) {
        marker.bindPopup(
          `<div style="font-family:Inter,sans-serif;">
            <strong style="color:#162344;font-size:13px;">${pt.title}</strong>
            ${pt.subtitle ? `<div style="color:#475569;font-size:12px;margin-top:2px;">${pt.subtitle}</div>` : ''}
          </div>`
        );
      }
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, zoom, JSON.stringify(markers)]);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="position-relative overflow-hidden rounded-4 border bg-light shadow-sm">
      <div ref={mapContainerRef} style={{ height, width: '100%' }} />
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        className="btn btn-light btn-sm position-absolute bottom-0 end-0 m-3 fw-bold text-brand-navy shadow border"
        style={{ zIndex: 400, fontSize: '12px' }}
      >
        Open in Google Maps ↗
      </a>
    </div>
  );
}
