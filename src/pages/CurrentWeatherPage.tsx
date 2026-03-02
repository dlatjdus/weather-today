import { useCallback } from 'react';
import  useFetch  from '../hooks/useFetch'
import { type WeatherResponse } from '../types/weather.ts';
import { getWeatherByCity } from "../api/weather"
import { weatherIconMap } from '../constants/weatherIconMap.ts';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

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

    if (!currentWeather) return; 

    const iconCode = currentWeather.weather[0].icon;
    const iconSrc = weatherIconMap[iconCode];


    return (
        <div className='bg-yellow-100'>
            {/*{isLoading && <p>로딩 중...</p>}*/}

            {/*{error && <p>{error}</p>}*/}
            
            {currentWeather && (
                <div className="flex gap-10 px-18 py-9">
                    <div>
                        <h2>{currentWeather.name}</h2>
                        <div>
                            {iconSrc && (
                                <img src={iconSrc} alt="weather icon" className="w-20 h-20"/>
                            )}
                        </div>
                        <p>
                            현재 날씨:{" "}
                            <strong>{currentWeather.weather[0].description}</strong>
                        </p>
                    </div>

                    <div>
                        <p>🌡 온도: {currentWeather.main.temp} ℃</p>
                        <p>🤔 체감온도: {currentWeather.main.feels_like} ℃</p>
                        <p>💧 습도: {currentWeather.main.humidity} %</p>
                        <p>💨 풍속: {currentWeather.wind.speed} m/s</p>
                    </div>

                    {currentWeather.rain && (
                        <p>🌧 최근 1시간 강수량: {currentWeather.rain["1h"]} mm</p>
                    )}
                </div>
            )}  
            <Navbar/>
            <Outlet context={{city: city, currentWeather: currentWeather}}/>    
        </div>
    )
}