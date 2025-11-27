import { useState } from "react";

export default function useWeather() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setWeatherData(null); 
    setError("");

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=tr&appid=${apiKey}`
      );

      if (!response.ok) {
        throw new Error("Şehir bulunamadı!");
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return { weatherData, loading, fetchWeather , error};
}
