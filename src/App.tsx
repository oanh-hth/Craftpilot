import { PATHS, STOPS, WORLDS } from './data/index.ts'

/**
 * Placeholder screen that proves the content loads.
 * The real app shell (map, lesson page, quiz, progress) is yours to build in Phase 2.
 */
function App() {
  return (
    <main>
      <h1>Craftpilot</h1>
      <p>Learn it by hand. Fly it with AI.</p>
      <p>
        Content loaded: {WORLDS.length} worlds, {STOPS.length} stops on {PATHS.length} paths.
      </p>
      <ul>
        {PATHS.map((path) => (
          <li key={path.id}>
            {path.name}: {path.worlds.length} worlds
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
