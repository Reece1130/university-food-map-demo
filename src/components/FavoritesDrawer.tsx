import { Heart, MapPin, Star, X } from 'lucide-react';
import type { Restaurant } from '../types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  restaurants: Restaurant[];
  onClose: () => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onToggleFavorite: (restaurantId: string) => void;
}

export function FavoritesDrawer({
  isOpen,
  restaurants,
  onClose,
  onOpenRestaurant,
  onToggleFavorite,
}: FavoritesDrawerProps) {
  return (
    <div className={`drawer-overlay ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}>
      <div className="absolute inset-0 bg-black/30" onClick={onClose} role="presentation" />
      <aside className={`drawer-panel ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <p className="eyebrow">我的收藏</p>
            <h2 className="text-xl font-bold text-[var(--ink)]">留给未来纠结时的安全牌</h2>
          </div>
          <button className="rounded-full bg-[var(--card-muted)] p-2 text-[var(--ink)]" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto px-5 py-5">
          {restaurants.length === 0 ? (
            <div className="rounded-[28px] bg-[var(--card-muted)] p-5 text-sm leading-7 text-[var(--muted)]">
              你还没有收藏任何店。看到“看起来就会想再去一次”的店，记得点一下小心心。
            </div>
          ) : null}

          {restaurants.map((restaurant) => (
            <div
              className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-4"
              key={restaurant.id}
            >
              <div className="flex items-start gap-3">
                <img
                  alt={restaurant.name}
                  className="h-20 w-20 rounded-2xl object-cover"
                  src={restaurant.image}
                />
                <div className="min-w-0 flex-1">
                  <button
                    className="text-left text-base font-bold text-[var(--ink)]"
                    onClick={() => onOpenRestaurant(restaurant)}
                    type="button"
                  >
                    {restaurant.name}
                  </button>
                  <p className="mt-1 text-sm text-[var(--muted)]">{restaurant.description}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Star size={14} />
                      {restaurant.rating.toFixed(1)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} />
                      {restaurant.distance} 米
                    </span>
                  </div>
                </div>
                <button
                  className="rounded-full bg-[var(--accent-soft)] p-2 text-[var(--accent)]"
                  onClick={() => onToggleFavorite(restaurant.id)}
                  type="button"
                >
                  <Heart className="fill-current" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
