import { Compass, MapPinned, School } from 'lucide-react';
import type { Restaurant, University } from '../types';

interface MapViewProps {
  restaurants: Restaurant[];
  selectedRestaurantId: string | null;
  university: University;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function MapView({
  restaurants,
  selectedRestaurantId,
  university,
  onSelectRestaurant,
}: MapViewProps) {
  return (
    <section className="panel overflow-hidden p-0">
      <div className="map-header">
        <div>
          <p className="eyebrow text-white/70">地图区域</p>
          <h2 className="text-xl font-bold text-white">校园周边热力觅食带</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
            这是一个为演示设计的校园地图占位区。点击点位会同步高亮店铺卡片，
            点击列表卡片也会反向联动回来。
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-white/75">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
            <School size={14} />
            {university.shortName} 校区
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
            <Compass size={14} />
            步行范围内优先
          </span>
        </div>
      </div>

      <div className="relative h-[360px] overflow-hidden sm:h-[420px]">
        <div className="map-grid h-full w-full">
          <div className="absolute left-[12%] top-[16%] h-32 w-32 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-[12%] right-[10%] h-36 w-36 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute left-[47%] top-[48%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/25 bg-slate-950/45 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur">
            <MapPinned size={16} />
            {university.name}
          </div>

          {restaurants.map((restaurant) => {
            const isActive = restaurant.id === selectedRestaurantId;
            return (
              <button
                key={restaurant.id}
                className={`campus-dot ${isActive ? 'campus-dot-active' : ''}`}
                onClick={() => onSelectRestaurant(restaurant)}
                style={{
                  left: `${restaurant.mapPosition.x}%`,
                  top: `${restaurant.mapPosition.y}%`,
                }}
                title={restaurant.name}
                type="button"
              >
                <span>{restaurant.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
