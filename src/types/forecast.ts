export interface ForecastItem {
    dt: number;
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        humidity: number;
    };
    weather: {
        main: string;
        description: string;
        icon: string;
    }[];
    clouds: {
        all: string;
    };
    wind: {
        speed: number;
        deg: number;
        gust: number;
    };
    rain: {
        "3h": number;
    };
    dt_txt: string;
}

export interface ForecastResponse {
    list: ForecastItem[];
    city: {
        name: string;
    };
}