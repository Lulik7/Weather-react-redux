import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchWeather } from '../store/weatherThunks';

const Weather: React.FC = () => {
  const dispatch = useAppDispatch();
  const { city, temp, humidity, windSpeed, loading, error } = useAppSelector((state: any) => state.weather);
  const [searchCity, setSearchCity] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      dispatch(fetchWeather(searchCity));
    }
  };

  React.useEffect(() => {
    // Initial load with default city
    dispatch(fetchWeather('Harish'));
  }, []);

  return (
    <div className="card">
      <div className="search">
        <form onSubmit={handleSearch} className="search">
          <input
            type="text"
            placeholder="Enter city name..."
            spellCheck="false"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            <img src="./img/search.png" alt="search" />
          </button>
        </form>
      </div>
      <div className="weather">
        <img src="./img/rain.png" className="weather-icon" alt="weather" />
        <h1 className="temp">
          {loading ? 'Loading...' : error ? '--' : `${temp}°C`}
        </h1>
        <h2 className="city">{error || city}</h2>
        <div className="details">
          <div className="col">
            <img src="./img/humidity.png" alt="humidity" />
            <div>
              <p className="humidity">{humidity}%</p>
              <p>Humidity</p>
            </div>
          </div>
          <div className="col">
            <img src="./img/wind.png" alt="wind" />
            <div>
              <p className="wind">{windSpeed} km/h</p>
              <p>Wind Speed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
