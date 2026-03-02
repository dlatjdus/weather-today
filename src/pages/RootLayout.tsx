import { useState } from 'react';
import useDebounce from "../hooks/useDebounce";
import SEARCH_DEBOUNCE_DELAY from "../constants/delay";
import CurrentWeatherPage from "./CurrentWeatherPage";

export default function RootLayout() {
    const [city, setCity] = useState('Seoul');
    const debouncedCity = useDebounce(city, SEARCH_DEBOUNCE_DELAY);

    return (
        <>
          <div className='flex items-center gap-10 px-18 py-9 bg-pink-100'>
            <div>Weather Today</div>
            <div className='flex items-center gap-2'>
              <label>날씨 검색</label>
              <input 
                className="w-80 px-3 py-1 bg-white rounded"
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                placeholder='도시 이름 입력'
              />
            </div>
          </div>
          <CurrentWeatherPage city={debouncedCity}/>
        </>
    )
}