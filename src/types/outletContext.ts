import type { WeatherResponse } from "./weather";

export type OutletContext = {
    city: string;
    currentWeather: WeatherResponse | undefined;
}