import { type OutfitRecommendation } from "../types/outfit";
import { type WeatherResponse } from "../types/weather";

export default function recommedOutfit(w: WeatherResponse): OutfitRecommendation {
    const temp = w.main.temp;
    const feels = w.main.feels_like;
    const wind = w.wind.speed;
    const main = w.weather?.[0]?.main ?? "";
    const rain1h = w.rain?.["1h"] ?? 0;

    const isRainy = main === "Rain" || main === "Drizzle" || rain1h > 0;
    const isSnowy = main === "Snow";
    const isThunder = main === "Thunderstorm";
    const isMisty = ["Mist", "Fog", "Haze", "Smoke", "Dust", "Sand", "Ash"].includes(main);

    // 체감온도가 더 낮거나 바람이 세면 한 단계 따뜻하게(간단 보정)
    let effective = Math.min(temp, feels);
    if (wind >= 7) effective -= 2;

    const items: string[] = [];
    const tips: string[] = [];

    // 기온 구간 룰
    if (effective <= 0) {
        items.push("롱패딩/두꺼운 패딩", "기모 이너/니트", "기모 바지", "목도리/장갑");
    } else if (effective <= 8) {
        items.push("코트/경량패딩", "니트/후드", "긴바지");
    } else if (effective <= 16) {
        items.push("자켓/바람막이", "맨투맨/긴팔", "긴바지");
    } else if (effective <= 22) {
        items.push("가디건/얇은 자켓(선택)", "셔츠/긴팔", "면바지/청바지");
    } else if (effective <= 27) {
        items.push("반팔", "얇은 바지/반바지(취향)", "가벼운 겉옷(실내 냉방 대비");
        tips.push("실내 냉방 강하면 얇은 겉옷 챙기기");
    } else {
        items.push("민소매/반팔", "반바지/얇은 바지", "통풍 좋은 신발");
        tips.push("햇빛 강하면 모자/선크림");
    }

    // 날씨 보정 룰
    if (isRainy) {
        items.push("우산", "방수되는 겉옷/신발");
        tips.push("미끄러움 주의");
    } 
    if (isSnowy) {
        items.push("방한 부츠/미끄럼 방지 신발");
        tips.push("보온 우선 + 길 미끄러움 주의");
    }
    if (isThunder) {
        tips.push("천둥/번개 시 야외 활동 주의");
    }
    if (isMisty) {
        tips.push("시야 안 좋을 수 있어요(운전/이동 주의");
    }

    const uniq = Array.from(new Set(items));

    return {
        title: `오늘은 체감 약 ${Math.round(effective)}℃ 느낌이에요`,
        items: uniq,
        tips: tips.length ? tips: undefined,
    }
}