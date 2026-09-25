import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom"

import Home from "./pages/Home"
import Payroll from "./pages/Payroll"
import Studeaf from "./pages/Studeaf"
import Cara from "./pages/Cara"
import Singkron from "./pages/Singkron"
import Sap from "./pages/Sap"
import ComingSoon from "./pages/ComingSoon"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
        path="/projects/payroll"
        element={<Payroll />}
        />

        <Route
        path="/projects/studeaf"
        element={<Studeaf />}
        />

        <Route
        path="/projects/cara"
        element={<Cara />}
        />

        <Route
        path="/projects/singkron"
        element={<Singkron />}
        />

        <Route
        path="/projects/sap"
        element={<Sap />}
        />

        {/* aliases matching the ids in data/projects.js and the "UP NEXT" links */}
        <Route
        path="/projects/pupuk"
        element={<Payroll />}
        />

        <Route
        path="/projects/pama"
        element={<Sap />}
        />

        {/* any other project: its case study isn't written yet */}
        <Route
        path="/projects/:id"
        element={<ComingSoon />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App