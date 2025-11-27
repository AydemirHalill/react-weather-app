import WeatherCard from "./components/WeatherCard.jsx";
import Search from "./components/Search.jsx";
import useWeather from "./hooks/useWeather.js";

function App() {
  const { weatherData, loading, error, fetchWeather } = useWeather();

  return (
    <div className="container ">
      <div className="row vh-100 d-flex justify-content-center align-items-center">
        <div className="col-md-5">
          <div className="card shadow p-4 text-center mt-2 mb-2">
            <h2>Hava Durumu</h2>
            <Search onSearch={fetchWeather} />
            {loading && <p className="fw-bold m-2">Aranıyor...</p>}
            {error && <p className="text-danger fw-bold m-2 ">{error}</p>}
            {weatherData && <WeatherCard data={weatherData} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
