const API_KEY = "46f8255834c8d263f2f8b0b1eae5e7b8";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

export interface WeatherApiResponse {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
}

export const fetchWeatherData = async (city: string): Promise<WeatherApiResponse> => {
  const response = await fetch(
    `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch weather data');
  }

  return response.json();
};
