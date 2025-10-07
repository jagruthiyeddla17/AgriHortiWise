import React, { useState } from 'react';
import './Style.css';

const api = {
  key: "ff629d1b4cd7e3304c3cf1dd6e555fc4",
  base: "https://api.openweathermap.org/data/2.5/",
};

function WeatherPage() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState({});

  const searchPressed = () => {
    fetch(`${api.base}weather?q=${search}&units=metric&APPID=${api.key}`)
      .then((res) => res.json())
      .then((result) => {
        setWeather(result);
      });
  };

  return (
    <div className="weather-page">
      <div className="weather-card">
        <h2 className="page-title">☁️ Weather Whisperer 🌦️</h2>
        <p className="subtitle">Type a city, and we'll tell you if it's sweat or sweater weather!</p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter your city or town..."
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={searchPressed}>Get Forecast</button>
        </div>

        {typeof weather.main !== "undefined" ? (
          <div className="weather-info">
            <h3>{weather.name}, {weather.sys.country}</h3>
            <p className="temp">{weather.main.temp}°C</p>
            <p className="condition">
              {weather.weather[0].main} - {weather.weather[0].description}
            </p>
            <p className="note">Perfect planning starts with perfect forecasting.</p>
          </div>
        ) : (
          <p className="default-note"> Your farm’s future is just a city away...</p>
        )}
      </div>
    </div>
  );
}

export default WeatherPage;
