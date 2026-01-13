import { axiosClient } from "../apis/axiosClient";
import type { ForecastResponse } from "../types/forecast";
import type { WeatherResponse } from "../types/weather";

export const getWeatherByCity = (city: string): Promise<WeatherResponse> => {
    return axiosClient
    .get<WeatherResponse>('/weather', {
        params: {q: city},
    })
    .then(res => res.data)
}
// api 함수에서 리턴값이 있어야 함

export const getForecastByCity = (city: string): Promise<ForecastResponse> => {
    return axiosClient
    .get<ForecastResponse>('/forecast', {
        params: {q: city},
    })
    .then(res => res.data)
}