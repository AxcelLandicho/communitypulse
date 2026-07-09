import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.markercluster'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { concernStatusMeta } from '../../data/concerns.js'

// Bundle the default marker assets so the map works offline (only the
// OpenStreetMap tiles need a connection).
L.Marker.prototype.options.icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Fictional San Isidro Community — the demo's home coordinates.
export const COMMUNITY_CENTER = [14.652, 121.048]

const OSM_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

// Leaflet caches its container size at mount; inside modals/flex layouts that
// size can settle a frame later, leaving gray or misaligned tiles. Re-measure
// once mounted and again after layout/animation settles.
function InvalidateSize() {
  const map = useMap()
  useEffect(() => {
    const t1 = setTimeout(() => map.invalidateSize(), 50)
    const t2 = setTimeout(() => map.invalidateSize(), 350)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [map])
  return null
}

// Shared modal shell: full-screen map dialog with Escape/backdrop close and
// scroll lock — the large canvas makes precise pinning practical.
function MapModal({ title, hint, onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  // Portal to <body>: the page's entry animation creates a transform
  // containing block, which would trap this "fixed" overlay inside the page
  // flow (cut off, unreachable Done button). At body level, fixed means fixed.
  return createPortal(
    <div
      className="modal-scrim"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal modal-wide" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div>
            <div className="modal-title">{title}</div>
            {hint && (
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-muted)', marginTop: 2 }}>{hint}</p>
            )}
          </div>
          <button type="button" className="modal-close" aria-label="Close map" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function ExpandButton({ onClick }) {
  return (
    <button type="button" className="map-expand" aria-label="Open the map full screen" onClick={onClick}>
      ⛶ Expand
    </button>
  )
}

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]))

function popupHtml(c) {
  const label = concernStatusMeta[c.status]?.label ?? c.status
  return `<div style="min-width:190px">
      <div style="font-weight:700;margin-bottom:4px">${esc(c.title)}</div>
      <div style="font-size:12px;color:#4d5a6e;margin-bottom:6px">${esc(label)} · ${esc(c.location)}</div>
      <a href="#/track/concern/${esc(c.id)}" style="font-weight:650;color:#1c5cab">Open report →</a>
    </div>`
}

// Clustered pins: nearby reports collapse into a numbered bubble that splits
// apart as you zoom — so the map stays readable as concern volume grows.
// Built imperatively with leaflet.markercluster; popups use hash links so a
// click navigates through HashRouter without React inside the popup.
function ClusteredPins({ concerns }) {
  const map = useMap()
  useEffect(() => {
    const group = L.markerClusterGroup({
      maxClusterRadius: 48,
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
    })
    concerns
      .filter((c) => c.lat && c.lng)
      .forEach((c) => {
        L.marker([c.lat, c.lng]).bindPopup(popupHtml(c)).addTo(group)
      })
    map.addLayer(group)
    return () => {
      map.removeLayer(group)
    }
  }, [map, concerns])
  return null
}

// Reacts to a search selection: fly to the concern and open its popup.
function FlyToFocus({ focus }) {
  const map = useMap()
  useEffect(() => {
    if (!focus) return
    map.flyTo([focus.lat, focus.lng], 18, { duration: 0.7 })
    const t = setTimeout(() => {
      L.popup({ offset: [0, -30] }).setLatLng([focus.lat, focus.lng]).setContent(popupHtml(focus)).openOn(map)
    }, 720)
    return () => clearTimeout(t)
  }, [focus, map])
  return null
}

// Search box overlaid on the map — type to locate a pin, click a result to
// fly there. Shared by the inline and modal maps.
function MapSearch({ concerns, onPick }) {
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const matches = query
    ? concerns
        .filter((c) => c.lat && c.lng)
        .filter(
          (c) =>
            c.title.toLowerCase().includes(query) ||
            c.location.toLowerCase().includes(query) ||
            (c.category ?? '').toLowerCase().includes(query),
        )
        .slice(0, 6)
    : []

  return (
    <div className="map-search">
      <input
        className="input"
        placeholder="Search reports by title, place, or category…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search the map for a concern"
      />
      {query && (
        <ul className="map-search-results">
          {matches.length === 0 ? (
            <li className="map-search-empty">No pinned reports match “{q}”.</li>
          ) : (
            matches.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => {
                    onPick({ ...c, _k: Date.now() })
                    setQ('')
                  }}
                >
                  <strong>{c.title}</strong>
                  <span>{c.location}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}

// Read-only map of concern reports with pins, search, expandable to a modal.
export function ConcernPinsMap({ concerns, height = 420 }) {
  const [expanded, setExpanded] = useState(false)
  const [focus, setFocus] = useState(null)
  const [focusModal, setFocusModal] = useState(null)
  const pinned = concerns.filter((c) => c.lat && c.lng)
  const center = pinned.length > 0 ? [pinned[0].lat, pinned[0].lng] : COMMUNITY_CENTER

  return (
    <>
      <div className="map-box" style={{ height }}>
        <MapSearch concerns={concerns} onPick={setFocus} />
        <MapContainer center={center} zoom={16} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
          <TileLayer url={OSM_URL} attribution={OSM_ATTRIBUTION} />
          <InvalidateSize />
          <ClusteredPins concerns={concerns} />
          <FlyToFocus focus={focus} />
        </MapContainer>
        <ExpandButton onClick={() => setExpanded(true)} />
      </div>

      {expanded && (
        <MapModal
          title="Concern map"
          hint="Search or click a pin to open its report."
          onClose={() => setExpanded(false)}
        >
          <div className="map-box map-fill">
            <MapSearch concerns={concerns} onPick={setFocusModal} />
            <MapContainer center={center} zoom={16} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
              <TileLayer url={OSM_URL} attribution={OSM_ATTRIBUTION} />
              <InvalidateSize />
              <ClusteredPins concerns={concerns} />
              <FlyToFocus focus={focusModal} />
            </MapContainer>
          </div>
        </MapModal>
      )}
    </>
  )
}

function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick([Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6))])
    },
  })
  return null
}

// Click-to-pin picker used when filing a report; expandable for precision.
export function LocationPicker({ value, onChange, height = 280 }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <div className="map-box" style={{ height }}>
        <MapContainer
          center={value ?? COMMUNITY_CENTER}
          zoom={16}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer url={OSM_URL} attribution={OSM_ATTRIBUTION} />
          <InvalidateSize />
          <ClickHandler onPick={onChange} />
          {value && <Marker position={value} />}
        </MapContainer>
        <ExpandButton onClick={() => setExpanded(true)} />
      </div>

      {expanded && (
        <MapModal
          title="Pin the exact spot"
          hint="Scroll to zoom, click to place the pin — precision is what gets things fixed."
          onClose={() => setExpanded(false)}
        >
          <div className="map-box map-fill">
            <MapContainer
              center={value ?? COMMUNITY_CENTER}
              zoom={17}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom
            >
              <TileLayer url={OSM_URL} attribution={OSM_ATTRIBUTION} />
          <InvalidateSize />
              <ClickHandler onPick={onChange} />
              {value && <Marker position={value} />}
            </MapContainer>
          </div>
        </MapModal>
      )}
    </>
  )
}
