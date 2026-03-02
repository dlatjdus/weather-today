import { useCallback } from 'react';
import  useFetch  from '../hooks/useFetch'
import { type ForecastResponse } from '../types/forecast.ts';
import { getForecastByCity } from "../api/weather"
import { useOutletContext } from 'react-router-dom'; 
import { type OutletContext } from '../types/outletContext.ts';

export default function ForecastPage() {
    const { city } = useOutletContext<OutletContext>();

    const fetchWeatherForecast = useCallback(
        () => getForecastByCity(city),
        [city]
    )
    
    const { data: forecastWeather } = useFetch<ForecastResponse>(fetchWeatherForecast);
    console.log('forecastWeather:', forecastWeather);

    return (
        <>
        {forecastWeather && (
        <section style={{ marginTop: "24px" }}>
        <h3>🕒 24시간 예보</h3>

        <div
            style={{
            display: "flex",
            gap: "12px",
            overflowX: "auto",
            }}
        >
            {forecastWeather.list.slice(0, 8).map(item => (
            <div
                key={item.dt}
                style={{
                minWidth: "120px",
                padding: "12px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                textAlign: "center",
                }}
            >
                <p>{item.dt_txt.slice(11, 16)}</p>
                <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    alt=""
                />
                <p>{item.main.temp}℃</p>
                <p style={{ fontSize: "12px" }}>
                    {item.weather[0].description}
                </p>
            </div>
            ))}
        </div>
        </section>
        )}
        </>
    )
}