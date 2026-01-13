export type WeatherResponse = {
    name: string;
    weather: {
        id: number;
        main: string;
        description: string;
        icon: string;
    }[];
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        humidity: number;
    };
    wind: {
        speed: number;
        deg: number;
    }
   rain?: {
      "1h": number;
   };
   clouds: {
    all: number;
   };
}                    
                        
