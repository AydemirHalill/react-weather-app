import { useState } from "react";

export default function Search({ onSearch }) {
  const [city, setCity] = useState("");
  const handleInputChange = (e) => {
    setCity(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group mt-3">
        <input
          type="text"
          className="form-control mt-3 "
          placeholder="Şehir giriniz..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button className="btn btn-success mt-3" type="submit">
          <i className="bi bi-search p-4"></i>
        </button>
      </div>
    </form>
  );
}
