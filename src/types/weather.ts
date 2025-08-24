export interface WeatherData {
  city: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  loading: boolean;
  error: string | null;
}

export interface WeatherState {
  weather: WeatherData;
}

export const initialState: WeatherData = {
  city: '',
  temp: 0,
  humidity: 0,
  windSpeed: 0,
  loading: false,
  error: null,
};
