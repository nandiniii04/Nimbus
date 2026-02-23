import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import "./SearchBox.css";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const getWeatherInfo = async () => {
    try {
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error("City not found");
      const jsonResponse = await response.json();

      const result = {
        city: jsonResponse.name,
        country: jsonResponse.sys.country,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
        weatherMain: jsonResponse.weather[0].main,
        icon: jsonResponse.weather[0].icon,
        windSpeed: jsonResponse.wind.speed,
        visibility: jsonResponse.visibility,
      };
      setError(false);
      updateInfo(result);
    } catch (err) {
      setError(true);
    }
  };

  const handleChange = (e) => setCity(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      getWeatherInfo();
      setCity("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit(e);
  };

  return (
    <div className="search-container">
      <div className="search-inner">
        <TextField
          label="Search city..."
          variant="outlined"
          value={city}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          error={error}
          helperText={error ? "❌ City not found. Try again." : ""}
          className="search-input"
          InputProps={{
            style: { color: "inherit" },
          }}
        />
        <Button
          variant="contained"
          onClick={handleSubmit}
          className="search-btn"
          endIcon={<SearchIcon />}
        >
          Search
        </Button>
      </div>
    </div>
  );
}