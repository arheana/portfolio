import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom"

import Journal from "./components/journal/Journal"

// The old site (pages/, components/ outside journal/) is kept in the repo but no longer routed.

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* one journal for both: a case study opens over it */}
        <Route element={<Journal />}>
          <Route
            path="/"
            element={null}
          />

          <Route
            path="/work/:caseKey"
            element={null}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App
