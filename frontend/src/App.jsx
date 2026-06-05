import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import MechanicDashboard from "./pages/MechanicDashboard";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMechanicAuthenticated, setIsMechanicAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Auth
              onAuthSuccess={() => setIsAuthenticated(true)}
              onMechanicAuthSuccess={() => setIsMechanicAuthenticated(true)}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard onSignOut={() => setIsAuthenticated(false)} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/mechanic-dashboard"
          element={
            isMechanicAuthenticated ? (
              <MechanicDashboard onSignOut={() => setIsMechanicAuthenticated(false)} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}
