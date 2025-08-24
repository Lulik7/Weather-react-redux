import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WeatherData, initialState } from '../types/weather';

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    fetchWeatherStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchWeatherSuccess(state, action: PayloadAction<Omit<WeatherData, 'loading' | 'error'>>) {
      const { city, temp, humidity, windSpeed } = action.payload;
      state.city = city;
      state.temp = temp;
      state.humidity = humidity;
      state.windSpeed = windSpeed;
      state.loading = false;
      state.error = null;
    },
    fetchWeatherFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.city = 'Error!';
      state.temp = 0;
      state.humidity = 0;
      state.windSpeed = 0;
    },
  },
});

export const { fetchWeatherStart, fetchWeatherSuccess, fetchWeatherFailure } = weatherSlice.actions;
export default weatherSlice.reducer;
