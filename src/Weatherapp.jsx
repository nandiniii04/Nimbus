import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import CloudIcon from "@mui/icons-material/Cloud";
import SearchBox from "./SearchBox";
import Infobox from "./Infobox";
import "./Weatherapp.css";

export default function Weatherapp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const updateInfo = (info) => setWeatherInfo(info);

  return (
    <div className={`app-root ${darkMode ? "dark" : "light"}`}>
      {/* Animated background blobs */}
      <div className="bg-blob blob1" />
      <div className="bg-blob blob2" />
      <div className="bg-blob blob3" />

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="logo">
            <CloudIcon className="logo-icon" />
            <span className="logo-text">Nimbus</span>
            <span className="logo-sub">Weather</span>
          </div>
          <Tooltip title={darkMode ? "Switch to Light" : "Switch to Dark"}>
            <IconButton onClick={() => setDarkMode(!darkMode)} className="theme-toggle">
              {darkMode ? (
                <LightModeIcon sx={{ color: "#fbbf24" }} />
              ) : (
                <DarkModeIcon sx={{ color: "#6366f1" }} />
              )}
            </IconButton>
          </Tooltip>
        </header>

        {/* Hero Text */}
        {!weatherInfo && (
          <div className="hero-text">
            <h1 className="hero-title">Real-Time Weather</h1>
            <p className="hero-subtitle">
              Search any city to get instant weather updates 🌍
            </p>
          </div>
        )}

        {/* Search */}
        <SearchBox updateInfo={updateInfo} />

        {/* Weather Info — uses your filename Infobox */}
        {weatherInfo && <Infobox info={weatherInfo} />}

        {/* Empty state */}
        {!weatherInfo && (
          <div className="empty-state">
            <div className="empty-illustration">
              <span className="float-emoji">🌤</span>
              <span className="float-emoji delay-1">🌧</span>
              <span className="float-emoji delay-2">❄️</span>
            </div>
            <p className="empty-hint">Enter a city name to get started</p>
          </div>
        )}

        <footer className="app-footer">
          Built with ♥ using React &amp; OpenWeatherMap
        </footer>
      </div>
    </div>
  );
}