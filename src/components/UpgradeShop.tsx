import { useGameStore } from "../store/gameStore";
import { ShoppingBag } from "lucide-react";

export default function UpgradeShop() {
  const coins = useGameStore((s) => s.coins);
  const equipments = useGameStore((s) => s.equipments);
  const stations = useGameStore((s) => s.stations);
  const purchaseEquipment = useGameStore((s) => s.purchaseEquipment);

  const stationCount = stations.length;
  const maxStations = 4;

  return (
    <div className="bg-gradient-to-b from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200 shadow-inner overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-emerald-100 border-b border-emerald-200">
        <ShoppingBag className="w-5 h-5 text-emerald-600" />
        <span className="font-bold text-emerald-800">升级商店</span>
      </div>
      <div className="p-3 grid grid-cols-2 gap-2">
        {equipments.map((eq) => {
          const isStationUpgrade = eq.effectType === "new_station";
          const isMaxStations = isStationUpgrade && stationCount >= maxStations;
          const canAfford = coins >= eq.price;
          const isDisabled = eq.purchased || !canAfford || isMaxStations;

          return (
            <button
              key={eq.id}
              onClick={() => !isDisabled && purchaseEquipment(eq.id)}
              disabled={isDisabled}
              className={`
                flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center
                ${eq.purchased
                  ? "bg-gray-100 border-gray-200 opacity-60"
                  : isMaxStations
                    ? "bg-gray-100 border-gray-200 opacity-60"
                    : canAfford
                      ? "bg-white border-emerald-300 hover:border-emerald-500 hover:shadow-md hover:scale-105 cursor-pointer"
                      : "bg-white border-gray-200 opacity-70 cursor-not-allowed"
                }
              `}
            >
              <span className="text-2xl">{eq.emoji}</span>
              <span className="text-xs font-bold text-emerald-800 leading-tight">{eq.name}</span>
              <span className="text-xs text-gray-500 leading-tight">{eq.description}</span>
              {eq.purchased ? (
                <span className="text-xs text-emerald-600 font-bold">✅ 已购买</span>
              ) : isMaxStations ? (
                <span className="text-xs text-gray-400 font-bold">已满</span>
              ) : (
                <span className={`text-xs font-bold ${canAfford ? "text-amber-600" : "text-gray-400"}`}>
                  💰 {eq.price}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
