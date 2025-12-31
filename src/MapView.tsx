// Import Leaflet React components needed to render a real map
import { MapContainer, TileLayer } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'

// Import Leaflet CSS so the map tiles and controls actually display
import 'leaflet/dist/leaflet.css'

function MapView() {// This defines a React function component called MapView. A function component is just a JavaScript function that returns UI.

// Default center of the map using [latitude, longitude]
// This ensures the map always loads even if location access is denied later
const campusCenter: LatLngExpression = [49.2515, -123.0036]

//Initial zoom level (higher number = closer view)
const defaultZoom: number = 15

        return ( // The return statement tells React what HTML (JSX) to render on the screen.
      <div>
        {/* CHANGE: Leaflet MapContainer replaces the placeholder div */}
        <MapContainer
          center = {campusCenter} // CHANGE: Sets the initial map center to campus
          zoom={defaultZoom} // CHANGE: Sets the initial zoom level
          style={{
            height: '400px', // CHANGE: Explicit height so the map is visible
            width: '100%', // CHANGE: Full width of the parent container
          }}
        >
          {/* CHANGE: TileLayer provides the actual map imagery (roads, buildings, etc.) */}
          <TileLayer
            // CHANGE: OpenStreetMap tile server (free, no API key required)
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            // CHANGE: Required attribution for OpenStreetMap data
            attribution="© OpenStreetMap contributors"
          />
        </MapContainer>
      </div>
    );

}

export default MapView;// This makes the MapView component available to other files, so we can import and use it inside App.tsx.

