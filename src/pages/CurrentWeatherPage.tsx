import { useCallback } from 'react';
import  useFetch  from '../hooks/useFetch'
import { type WeatherResponse } from '../types/weather.ts';
import { getWeatherByCity } from "../api/weather"

type City = {
    city: string;
}

export default function CurrentWeatherPage({city}: City) {

    const fetchCurrentWeather = useCallback(
            () => getWeatherByCity(city),
            [city]
        );

    const { data: currentWeather , error, isLoading } = useFetch<WeatherResponse>(fetchCurrentWeather);
    console.log('currentWeather:', currentWeather);

    return (
        <div className='bg-yellow-100'>
            {isLoading && <p>로딩 중...</p>}

            {error && <p>{error}</p>}
            
            {currentWeather && (
                <div style={{ marginTop: "20px" }}>
                <h2>{currentWeather.name}</h2>

                <p>
                    현재 날씨:{" "}
                    <strong>{currentWeather.weather[0].description}</strong>
                </p>

                <p>🌡 온도: {currentWeather.main.temp} ℃</p>
                <p>🤔 체감온도: {currentWeather.main.feels_like} ℃</p>
                <p>💧 습도: {currentWeather.main.humidity} %</p>
                <p>💨 풍속: {currentWeather.wind.speed} m/s</p>

                {currentWeather.rain && (
                    <p>🌧 최근 1시간 강수량: {currentWeather.rain["1h"]} mm</p>
                )}
                </div>
            )}      
        </div>
    )
}