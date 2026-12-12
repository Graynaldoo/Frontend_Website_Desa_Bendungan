import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { POTENSI_LIST } from '../data/potensiData';

// Koordinat pusat Desa Bendungan, Kec. Gondang, Kab. Tulungagung, Jawa Timur
const DESA_CENTER = [-8.0718, 111.8434];
const DEFAULT_ZOOM = 15;

// Delineasi bentuk wilayah asli Desa Bendungan (termasuk aliran sungai & Dam Paingan di sisi timur)
const DESA_BOUNDARY = [
  [-8.0635, 111.8462],
  [-8.0638, 111.8484],
  [-8.0642, 111.8492],
  [-8.0662, 111.8488],
  [-8.0676, 111.8486],
  [-8.0684, 111.8480],
  [-8.0695, 111.8482],
  [-8.0703, 111.8472],
  [-8.0715, 111.8452],
  [-8.0728, 111.8438],
  [-8.0736, 111.8442],
  [-8.0758, 111.8436],
  [-8.0782, 111.8428],
  [-8.0802, 111.8422],
  [-8.0808, 111.8414],
  [-8.0806, 111.8404],
  [-8.0802, 111.8396],
  [-8.0794, 111.8392],
  [-8.0785, 111.8394],
  [-8.0774, 111.8400],
  [-8.0768, 111.8404],
  [-8.0756, 111.8404],
  [-8.0752, 111.8408],
  [-8.0718, 111.8414],
  [-8.0704, 111.8434],
  [-8.0692, 111.8442],
  [-8.0672, 111.8448],
  [-8.0665, 111.8456],
];

export const MAP_CATEGORIES = [
  { id: 'Lihat Semua', label: 'Lihat Semua', icon: '•', color: '#087f78' },
  { id: 'UMKM Kuliner', label: 'UMKM Kuliner', icon: '•', color: '#d97706' },
  { id: 'UMKM Perdagangan', label: 'UMKM Perdagangan', icon: '•', color: '#0284c7' },
  { id: 'UMKM Kerajinan', label: 'UMKM Kerajinan', icon: '•', color: '#087f78' },
  { id: 'Pertanian & Pengairan', label: 'Pertanian & Pengairan', icon: '•', color: '#15803d' },
];

function mapPotensiToLatLng(item) {
  if (Number.isFinite(item.lat) && Number.isFinite(item.lng)) {
    return [item.lat, item.lng];
  }
  const x = Number.isFinite(item.mapX) ? item.mapX : 50;
  const y = Number.isFinite(item.mapY) ? item.mapY : 50;
  const lat = -8.0644 - (y / 100) * 0.0150;
  const lng = 111.8396 + (x / 100) * 0.0078;
  return [lat, lng];
}

function getCategoryMeta(catId) {
  return MAP_CATEGORIES.find((c) => c.id === catId) || MAP_CATEGORIES[0];
}

function createPinIcon(meta, selected, labelText) {
  const size = selected ? 38 : 30;
  const badgeHtml = labelText
    ? `<div style="margin-top:4px;background:#173c43;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.28);">${labelText}</div>`
    : '';

  return L.divIcon({
    className: 'custom-village-pin',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <div style="
          width:${size}px;
          height:${size}px;
          border-radius:50%;
          background:${meta.color};
          border:3px solid #ffffff;
          box-shadow:0 4px 12px rgba(0,0,0,0.32);
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:${selected ? 17 : 13}px;
          line-height:1;
        ">${meta.icon}</div>
        ${badgeHtml}
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

export function InteractiveVillageMap({
  height = 480,
  items = POTENSI_LIST,
  selectedPotensiId = null,
  onSelectPoint = null,
  hideInternalFilters = false,
}) {
  const navigate = useNavigate();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const satelliteLayerRef = useRef(null);
  const labelsLayerRef = useRef(null);
  const streetLayerRef = useRef(null);
  const dropdownRef = useRef(null);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Lihat Semua');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activePoint, setActivePoint] = useState(null);
  const [mapMode, setMapMode] = useState('satellite');

  const allPoints = useMemo(() => {
    return (items || POTENSI_LIST).map((item) => {
      const [lat, lng] = mapPotensiToLatLng(item);
      return {
        id: item.id,
        slug: item.slug,
        name: item.name,
        category: item.category,
        dusun: item.dusun,
        wilayahLabel: item.wilayahLabel,
        excerpt: item.excerpt,
        address: item.address,
        lat,
        lng,
      };
    });
  }, [items]);

  const filteredPoints = useMemo(() => {
    if (hideInternalFilters) return allPoints;
    const q = search.trim().toLowerCase();
    return allPoints.filter((pt) => {
      const matchCat =
        selectedCategory === 'Lihat Semua' || pt.category === selectedCategory;
      const matchSearch =
        !q ||
        pt.name.toLowerCase().includes(q) ||
        pt.dusun.toLowerCase().includes(q) ||
        pt.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [allPoints, selectedCategory, search, hideInternalFilters]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: DESA_CENTER,
      zoom: 11,
      zoomControl: false,
      attributionControl: true,
    });

    const satellite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles © Esri',
        maxZoom: 19,
      }
    );

    const labels = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        opacity: 0.9,
      }
    );

    const street = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '© OpenFreeMap © OpenMapTiles Data from OpenStreetMap',
        maxZoom: 19,
      }
    );

    satellite.addTo(map);
    labels.addTo(map);

    // Garis batas wilayah Desa Bendungan gaya Google Maps (putih + putus-putus merah)
    L.polygon(DESA_BOUNDARY, {
      color: '#ffffff',
      weight: 5,
      opacity: 0.9,
      fillColor: '#087f78',
      fillOpacity: 0.08,
    }).addTo(map);

    L.polygon(DESA_BOUNDARY, {
      color: '#dc2626',
      weight: 2.5,
      dashArray: '8, 7',
      opacity: 0.95,
      fill: false,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    layerGroupRef.current = group;
    satelliteLayerRef.current = satellite;
    labelsLayerRef.current = labels;
    streetLayerRef.current = street;

    const flyTimer = setTimeout(() => {
      map.flyTo(DESA_CENTER, DEFAULT_ZOOM, {
        duration: 1.8,
        easeLinearity: 0.25,
      });
    }, 350);

    return () => {
      clearTimeout(flyTimer);
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const sat = satelliteLayerRef.current;
    const lbl = labelsLayerRef.current;
    const str = streetLayerRef.current;
    if (!map || !sat || !lbl || !str) return;

    if (mapMode === 'satellite') {
      if (map.hasLayer(str)) map.removeLayer(str);
      if (!map.hasLayer(sat)) sat.addTo(map);
      if (!map.hasLayer(lbl)) lbl.addTo(map);
    } else {
      if (map.hasLayer(sat)) map.removeLayer(sat);
      if (map.hasLayer(lbl)) map.removeLayer(lbl);
      if (!map.hasLayer(str)) str.addTo(map);
    }
  }, [mapMode]);

  useEffect(() => {
    const group = layerGroupRef.current;
    const map = mapInstanceRef.current;
    if (!group || !map) return;

    group.clearLayers();

    filteredPoints.forEach((pt) => {
      const meta = getCategoryMeta(pt.category);
      const isSelected =
        (selectedPotensiId && pt.id === selectedPotensiId) ||
        activePoint?.id === pt.id;
      const marker = L.marker([pt.lat, pt.lng], {
        icon: createPinIcon(meta, isSelected, isSelected ? pt.name : null),
      });

      marker.on('click', () => {
        setActivePoint(pt);
        if (onSelectPoint) {
          onSelectPoint(pt.id);
        }
        map.panTo([pt.lat, pt.lng], { animate: true });
      });

      marker.addTo(group);
    });
  }, [filteredPoints, selectedPotensiId, activePoint, onSelectPoint]);

  useEffect(() => {
    if (!selectedPotensiId || !mapInstanceRef.current) return;
    const target = allPoints.find((p) => p.id === selectedPotensiId);
    if (target) {
      mapInstanceRef.current.panTo([target.lat, target.lng], { animate: true });
    }
  }, [selectedPotensiId, allPoints]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetView = () => {
    mapInstanceRef.current?.setView(DESA_CENTER, DEFAULT_ZOOM, { animate: true });
  };

  const activeCategoryMeta = getCategoryMeta(selectedCategory);

  return (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        zIndex: 1,
        width: '100%',
        height,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        background: '#173c43',
      }}
    >
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

      {/* Top-Left Floating Search & Category Controls */}
      {!hideInternalFilters && (
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            right: 64,
            zIndex: 500,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              flex: '1 1 190px',
              maxWidth: 260,
              pointerEvents: 'auto',
            }}
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Telusuri Peta Potensi"
              aria-label="Telusuri Peta Potensi"
              style={{
                width: '100%',
                height: 44,
                padding: '0 38px 0 14px',
                borderRadius: 10,
                border: '1px solid rgba(220, 230, 226, 0.9)',
                background: '#ffffff',
                color: 'var(--color-text)',
                fontSize: 14,
                fontWeight: 500,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
                outline: 'none',
              }}
            />
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)',
                pointerEvents: 'none',
              }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>

          <div
            ref={dropdownRef}
            style={{
              position: 'relative',
              flex: '1 1 190px',
              maxWidth: 250,
              pointerEvents: 'auto',
            }}
          >
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              style={{
                width: '100%',
                height: 44,
                padding: '0 12px',
                borderRadius: 10,
                border: '1px solid rgba(220, 230, 226, 0.9)',
                background: '#ffffff',
                color: 'var(--color-text)',
                fontSize: 14,
                fontWeight: 600,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {selectedCategory !== 'Lihat Semua' && <span>{activeCategoryMeta.icon}</span>}
                <span>{activeCategoryMeta.label}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{
                  flexShrink: 0,
                  color: 'var(--color-text-muted)',
                  transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.18s ease',
                }}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {dropdownOpen && (
              <ul
                role="listbox"
                aria-label="Filter kategori potensi peta"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 6px)',
                  left: 0,
                  right: 0,
                  width: '100%',
                  margin: 0,
                  padding: 6,
                  listStyle: 'none',
                  background: '#ffffff',
                  borderRadius: 12,
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 16px 36px rgba(0, 0, 0, 0.22)',
                  maxHeight: 280,
                  overflowY: 'auto',
                  zIndex: 600,
                }}
              >
                {MAP_CATEGORIES.map((cat) => {
                  const isActive = cat.id === selectedCategory;
                  return (
                    <li key={cat.id} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setDropdownOpen(false);
                        }}
                        style={{
                          width: '100%',
                          minHeight: 40,
                          padding: '8px 10px',
                          border: 'none',
                          borderRadius: 8,
                          background: isActive ? 'var(--color-primary-soft)' : 'transparent',
                          color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                          fontWeight: isActive ? 700 : 500,
                          fontSize: 13.5,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        {cat.id !== 'Lihat Semua' && (
                          <span style={{ fontSize: 16, lineHeight: 1 }}>{cat.icon}</span>
                        )}
                        <span>{cat.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Top-Right Zoom & Layer Controls */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 14,
          zIndex: 500,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          alignItems: 'flex-end',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            background: '#ffffff',
            borderRadius: 10,
            border: '1px solid rgba(220, 230, 226, 0.9)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset posisi peta"
            title="Pusatkan ke Desa Bendungan"
            style={{
              width: 38,
              height: 38,
              minHeight: 38,
              border: 'none',
              borderBottom: '1px solid var(--color-border)',
              background: '#ffffff',
              color: 'var(--color-primary)',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ⌖
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Perbesar peta"
            style={{
              width: 38,
              height: 38,
              minHeight: 38,
              border: 'none',
              borderBottom: '1px solid var(--color-border)',
              background: '#ffffff',
              color: 'var(--color-text)',
              fontSize: 18,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            +
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Perkecil peta"
            style={{
              width: 38,
              height: 38,
              minHeight: 38,
              border: 'none',
              background: '#ffffff',
              color: 'var(--color-text)',
              fontSize: 18,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            −
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMapMode((m) => (m === 'satellite' ? 'street' : 'satellite'))}
          style={{
            minHeight: 34,
            padding: '6px 10px',
            borderRadius: 8,
            border: '1px solid rgba(220, 230, 226, 0.9)',
            background: '#ffffff',
            color: 'var(--color-text)',
            fontSize: 12,
            fontWeight: 700,
            boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
            cursor: 'pointer',
          }}
        >
          {mapMode === 'satellite' ? 'OpenMapTiles' : 'Satelit'}
        </button>
      </div>

      {/* Bottom Floating Info Card when a Pin is Clicked */}
      {activePoint && (
        <div
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 14,
            maxWidth: 420,
            zIndex: 500,
            background: '#ffffff',
            borderRadius: 12,
            padding: '12px 14px',
            border: '1px solid var(--color-border)',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.22)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--color-primary)',
                marginBottom: 2,
              }}
            >
              {getCategoryMeta(activePoint.category).icon} {activePoint.category} ·{' '}
              {activePoint.dusun}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--color-text)' }}>
              {activePoint.name}
            </div>
            {activePoint.address && (
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                {activePoint.address}
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              <button
                type="button"
                onClick={() => navigate(`/potensi-desa/${activePoint.slug}`)}
                style={{
                  minHeight: 32,
                  padding: '4px 10px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'var(--color-primary)',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Lihat Detail
              </button>
            </div>
          </div>
          <button
            type="button"
            aria-label="Tutup detail titik"
            onClick={() => setActivePoint(null)}
            style={{
              minHeight: 28,
              width: 28,
              height: 28,
              borderRadius: 6,
              border: '1px solid var(--color-border)',
              background: '#fff',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
