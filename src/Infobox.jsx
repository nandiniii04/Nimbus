import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import AirIcon from "@mui/icons-material/Air";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import "./Infobox.css";

// Unsplash image based on weather condition
const getWeatherImage = (weatherMain, temp) => {
  if (weatherMain === "Rain" || weatherMain === "Drizzle" || weatherMain === "Thunderstorm") {
    return "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=800&auto=format&fit=crop";
  }
  if (weatherMain === "Snow") {
    return "https://images.unsplash.com/photo-1547754980-3df97fed72a8?w=800&auto=format&fit=crop";
  }
  if (weatherMain === "Clouds" || weatherMain === "Mist" || weatherMain === "Fog" || weatherMain === "Haze") {
    return "https://images.unsplash.com/photo-1499956827185-0d63ee78a910?w=800&auto=format&fit=crop";
  }
  if (temp <= 15) {
    return "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop";
  }
  // Hot / sunny
  return "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=800&auto=format&fit=crop";
};

const getWeatherLabel = (weatherMain, temp) => {
  if (weatherMain === "Rain" || weatherMain === "Drizzle") return "🌧 Rainy";
  if (weatherMain === "Thunderstorm") return "⛈ Storm";
  if (weatherMain === "Snow") return "❄️ Snowy";
  if (weatherMain === "Clear" && temp > 30) return "🔥 Hot";
  if (temp <= 15) return "🧊 Cold";
  return "🌤 Pleasant";
};

export default function InfoBox({ info }) {
  if (!info) return null;

  const bgImage = getWeatherImage(info.weatherMain, info.temp);
  const label = getWeatherLabel(info.weatherMain, info.temp);

  return (
    <div className="infobox-wrapper">
      <Card className="weather-card" elevation={0}>
        {/* Hero image */}
        <div className="card-image-container">
          <CardMedia
            component="img"
            height="220"
            image={bgImage}
            alt={info.weather}
            className="card-image"
          />
          <div className="image-overlay" />
          {/* City + Temp overlay */}
          <div className="city-overlay">
            <div className="city-name">
              {info.city}, <span>{info.country}</span>
            </div>
            <div className="main-temp">
              <img
                src={`https://openweathermap.org/img/wn/${info.icon}@2x.png`}
                alt={info.weather}
                className="weather-icon-img"
              />
              <span>{Math.round(info.temp)}°C</span>
            </div>
            <Chip label={label} className="weather-chip" size="small" />
          </div>
        </div>

        <CardContent className="card-content">
          {/* Description */}
          <Typography className="weather-desc">
            {info.weather.charAt(0).toUpperCase() + info.weather.slice(1)}
          </Typography>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <ThermostatIcon className="stat-icon feels" />
              <div className="stat-label">Feels Like</div>
              <div className="stat-value">{Math.round(info.feelsLike)}°C</div>
            </div>

            <div className="stat-card">
              <WaterDropIcon className="stat-icon humidity" />
              <div className="stat-label">Humidity</div>
              <div className="stat-value">{info.humidity}%</div>
            </div>

            <div className="stat-card">
              <AirIcon className="stat-icon wind" />
              <div className="stat-label">Wind</div>
              <div className="stat-value">{info.windSpeed} m/s</div>
            </div>

            <div className="stat-card">
              <VisibilityIcon className="stat-icon visibility" />
              <div className="stat-label">Visibility</div>
              <div className="stat-value">{(info.visibility / 1000).toFixed(1)} km</div>
            </div>
          </div>

          {/* Min / Max */}
          <div className="minmax-row">
            <div className="minmax-item">
              <ArrowDownwardIcon className="arrow-icon down" />
              <span className="minmax-label">Min</span>
              <span className="minmax-val">{Math.round(info.tempMin)}°C</span>
            </div>
            <div className="divider-v" />
            <div className="minmax-item">
              <DeviceThermostatIcon className="arrow-icon mid" />
              <span className="minmax-label">Current</span>
              <span className="minmax-val">{Math.round(info.temp)}°C</span>
            </div>
            <div className="divider-v" />
            <div className="minmax-item">
              <ArrowUpwardIcon className="arrow-icon up" />
              <span className="minmax-label">Max</span>
              <span className="minmax-val">{Math.round(info.tempMax)}°C</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}