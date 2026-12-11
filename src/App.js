
import React, { useState } from "react";

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Register from "./pages/Register";
import NavBar from './Components/NavBar';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Events from './pages/Events';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import { LanguageProvider } from './context/LanguageContext';

function AppContent() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn && <NavBar />}

      <Routes>

        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/" /> : <Login onLogin={() => setIsLoggedIn(true)} />
          }
        />

        <Route
  path="/signup"
  element={
    isLoggedIn ? <Navigate to="/" /> : <SignUp onLogin={() => setIsLoggedIn(true)} />
  }
/>

        <Route
          path="/"
          element={
            isLoggedIn ? <Home /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/about"
          element={
            isLoggedIn ? <About /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/contact"
          element={
            isLoggedIn ? <Contact /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/register"
          element={
            isLoggedIn ? <Register /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/events"
          element={
            isLoggedIn ? <Events /> : <Navigate to="/login" />
          }
        />

      </Routes>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

export default App;
