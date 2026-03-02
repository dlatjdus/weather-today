import clear from "../../icons/clear.png"
import clouds from "../../icons/clouds.png";
import rain from "../../icons/rain.png";
import snow from "../../icons/snow.png";
import thunder from "../../icons/thunder.png";
import mist from "../../icons/mist.png";

export const weatherIconMap: Record<string, string> = {
  "01d": clear,
  "01n": clear,
  "02d": clouds,
  "02n": clouds,
  "03d": clouds,
  "03n": clouds,
  "04d": clouds,
  "04n": clouds,
  "09d": rain,
  "09n": rain,
  "10d": rain,
  "10n": rain,
  "11d": thunder,
  "11n": thunder,
  "13d": snow,
  "13n": snow,
  "50d": mist,
  "50n": mist,
};