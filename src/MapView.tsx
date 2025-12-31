// Import Leaflet React components needed to render a real map
import { MapContainer, TileLayer } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'
// React hook used to store a reference to the Leaflet map instance
import { useRef, useState } from 'react'
// Import Leaflet CSS so the map tiles and controls actually display
import 'leaflet/dist/leaflet.css'
//Import the Leaflet Map type directly (no global L namespace)
import type { Map as LeafletMap } from 'leaflet'

function MapView() {// This defines a React function component called MapView. A function component is just a JavaScript function that returns UI.

  // Default center of the map using [latitude, longitude]
  // This ensures the map always loads even if location access is denied later
  const campusCenter: LatLngExpression = [49.2515, -123.0036]

  //Initial zoom level (higher number = closer view)
  const defaultZoom: number = 15

  //Ref that will hold the Leaflet map instance once mounted
  const mapRef = useRef<LeafletMap | null>(null)

  //  Message shown when location access is denied
  const [locationMessage, setLocationMessage] = useState<string | null>(null)


  // CHANGE: Function that recenters the map to the user's current location (one-time)
  const handleCenterOnMe = () => {
    // If the map is not ready yet, do nothing safely
    if (!mapRef.current) {
      return // Prevents crashes if clicked too early
    }

    // Ask the browser for the user's current position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Success callback: browser gave us coordinates

        const userLat = position.coords.latitude // User's latitude
        const userLng = position.coords.longitude // User's longitude

        // Tell Leaflet to move the map view to the user's location
        mapRef.current!.setView(
          [userLat, userLng], // New center of the map
          15 // Zoom level when centering
        )
      },
      () => {
        // CHANGE: Show a friendly message instead of failing silently
        setLocationMessage('Location access denied. Showing campus instead.')
      }

    )
  }
  return ( // The return statement tells React what HTML (JSX) to render on the screen.
    <div>
    
      {/* Button goes here, ABOVE the map */}
      <button onClick={handleCenterOnMe}>
        Center on Me
      </button>

      {/*Message shown only if location access is denied */}
      {locationMessage && (
        <p>{locationMessage}</p>
      )}

      {/* Leaflet MapContainer replaces the placeholder div */}
      <MapContainer
        center={campusCenter} // Sets the initial map center to campus
        zoom={defaultZoom} // Sets the initial zoom level
        style={{
          height: '400px', // Explicit height so the map is visible
          width: '100%', // Full width of the parent container
        }}
        ref={mapRef} // React ref now points directly to the Leaflet map
      >
        {/*TileLayer provides the actual map imagery (roads, buildings, etc.) */}
        <TileLayer
          //OpenStreetMap tile server (free, no API key required)
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // Required attribution for OpenStreetMap data
          attribution="© OpenStreetMap contributors"
        />
      </MapContainer>

    </div>
  );

}

export default MapView;// This makes the MapView component available to other files, so we can import and use it inside App.tsx.

