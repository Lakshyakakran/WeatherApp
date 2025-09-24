import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const Data = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [city, setCity] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    const apiKey = "749a039971ee676cc8d4ffb6940fd9bd";

    try {
      // Current weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      );
      const weatherJson = await weatherRes.json();

      if (weatherJson.cod !== 200) {
        alert("City not found!");
        setWeatherData(null);
        setForecastData([]);
        return;
      }
      setWeatherData(weatherJson);

      // Forecast (5-day / 3-hour)
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );
      const forecastJson = await forecastRes.json();

      // Extract forecast for next 3 days (one entry per day at 12:00)
      const next3Days = forecastJson.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      ).slice(0, 3);

      setForecastData(next3Days);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch weather data");
    }
  };

  return (
    <div className="w-full h-[85vh] gap-6 p-5 flex flex-col  relative lg:relative">
      <div className="w-full h-full flex flex-col lg:flex-row gap-6 justify-center items-start relative">

        {/* Box 1: Current Weather */}
        <div className="w-full lg:w-[28%] h-[25rem] lg:absolute top-20 rounded border border-gray-6 p-4">
          <div className="flex items-center border-2 border-gray-7 rounded overflow-hidden mb-4">
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-grow p-2 outline-none"
            />
            <button onClick={fetchWeather} className="p-2">
              <FaSearch className="text-white" size={20} />
            </button>
          </div>

          {weatherData && (
            <div className="mt-4 text-left flex flex-col items-start justify-between ">
              <h1 className="text-3xl font-bold">{weatherData.name}</h1>
              <div className="flex items-center mt-2 justify-between w-full">
                <img
                  src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                  alt={weatherData.weather[0].description}
                />
                <div className="ml-4 text-[1rem] font-bold">
                  <p>🌡 Temp: {weatherData.main.temp}°C</p>
                  <p>💧 Humidity: {weatherData.main.humidity}%</p>
                  <p>🧭 Pressure: {weatherData.main.pressure} hPa</p>
                  <p>Condition: {weatherData.weather[0].main}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Box 2: 3-Day Forecast */}
        <div className="w-full lg:w-[28%] lg:absolute left-[45%] top-90 rounded border border-gray-6 p-4 text-white">
          <h2 className="text-2xl font-bold mb-4">3-Day Forecast</h2>
          {forecastData.length === 0 && <p>No forecast data</p>}
          {forecastData.map((day, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between border border-gray-7 p-2 rounded mb-2"
            >
              <p>{new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: 'long', month: 'short', day: 'numeric' })}</p>
              <img
                src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                alt={day.weather[0].description}
              />
              <p>{Math.round(day.main.temp)}°C</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Data;
