import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MapView from './MapView' // Imports our MapView component so App.tsx can render it on the page
import CreateSessionForm from "./components/CreateSessionForm"; //  Import the CreateSessionForm component


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>StudyNav</h1>{/* Big heading shown at the top of the page */}

      <CreateSessionForm />   {/* Render the Create Session form placeholder */}

      <MapView /> {/* Renders the MapView component here, which inserts the map placeholder into the page. -Bear */}

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
