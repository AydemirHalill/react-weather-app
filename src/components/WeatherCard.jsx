export default function WeatherCard({ data }) {
  if (!data) return null;

  // siteden gelen API verileri

  const city = data.name;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const wind = data.wind.speed;
  const humidity = data.main.humidity;
  const pressure = data.main.pressure;

  // resimler verileri
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <div className="mt-4">
      <h3 className="text-capitalize fw-bold">{city}</h3>

      <img src={iconUrl} alt={desc} width={80} style={{ margin: "10px 0" }} />

      <div className="display-4 fw-bold text-black">{temp}°C</div>

      <p className="text-muted text-capitalize fst-italic lh-lg">{desc} </p>

      <hr />

      <p>
        <strong>
          <i className="bi bi-wind text-warning"></i> Rüzgar:
        </strong>{" "}
        {wind} km/h
      </p>
      <p>
        <strong>
          <i className="bi bi-moisture text-primary"></i> Nem:
        </strong>{" "}
        {humidity}%
      </p>
      <p>
        <strong>
          <i className="bi bi-speedometer2 text-danger"></i> Basınç:
        </strong>{" "}
        {pressure} hPa
      </p>
    </div>
  );
}
