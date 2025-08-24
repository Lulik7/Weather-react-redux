import { AppDispatch } from './store';
import { fetchWeatherStart, fetchWeatherSuccess, fetchWeatherFailure } from './weatherSlice';
import { fetchWeatherData } from '../services/weatherApi';

export const fetchWeather = (city: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(fetchWeatherStart());
    const data = await fetchWeatherData(city);
    
    dispatch(fetchWeatherSuccess({
      city: data.name,
      temp: Math.round(data.main.temp),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    }));
  } catch (error) {
    dispatch(fetchWeatherFailure(error instanceof Error ? error.message : 'Failed to fetch weather data'));
  }
};
