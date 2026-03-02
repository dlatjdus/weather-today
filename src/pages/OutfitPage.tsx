import recommedOutfit from "../utils/recommendOutfit"
import { useOutletContext } from 'react-router-dom'; 
import { type OutletContext } from '../types/outletContext.ts';

export default function OutfitPage() {
    const { currentWeather } = useOutletContext<OutletContext>();

    const outfit = currentWeather ? recommedOutfit(currentWeather): null;
    return (
        <>
            {outfit && (
                <div className="mt-4 p-4 bg-white/70 rounded">
                    <div className="font-bold mb-2">👕 옷 추천</div>
                    <div className="mb-2">{outfit.title}</div>
                    <ul className="list-disc pl-5">
                    {outfit.items.map((it) => (
                        <li key={it}>{it}</li>
                    ))}
                    </ul>
                    {outfit.tips && (
                    <div className="mt-2 text-sm">
                        {outfit.tips.map((t) => (
                        <div key={t}>💡 {t}</div>
                        ))}
                    </div>
                    )}
                </div>
            )}
        </>
    )
}