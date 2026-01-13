import { useState } from 'react';
import useDebounce from "../hooks/useDebounce";
import SEARCH_DEBOUNCE_DELAY from "../constants/delay";
import { Outlet } from 'react-router-dom';
import CurrentWeatherPage from "./CurrentWeatherPage";
import { Navbar } from '../components/Navbar';

export default function RootLayout() {
    const [city, setCity] = useState('Seoul');
    const debouncedCity = useDebounce(city, SEARCH_DEBOUNCE_DELAY);

    return (
        <>
          <div className='p-18 bg-pink-100'>
            <div className="px-2 py-5">Weather Today</div>
            <label className="p-2">날씨 검색</label>
            <input 
            className="px-3 py-1 bg-white rounded"
            value={city} 
            onChange={(e) => setCity(e.target.value)}
            placeholder='도시 이름 입력'/>
          </div>
          <CurrentWeatherPage city={debouncedCity}/>
          <Navbar/>
          <Outlet context={{city: debouncedCity}}/>
        </>
    )
}