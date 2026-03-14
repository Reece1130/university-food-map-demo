import { Heart, MapPin, Star, WalletCards } from 'lucide-react';
import type { Restaurant } from '../types';

interface RestaurantCardProps {
  isFavorite: boolean;
  isSelected: boolean;
  restaurant: Restaurant;
  onOpen: (restaurant: Restaurant) => void;
  onToggleFavorite: (restaurantId: string) => void;
}

export function RestaurantCard({
  isFavorite,
  isSelected,
  restaurant,
  onOpen,
  onToggleFavorite,
}: RestaurantCardProps) {
  return (
    <article
      className={`group restaurant-card ${isSelected ? 'restaurant-card-active' : ''}`}
      onClick={() => onOpen(restaurant)}
    >
      <div className="relative overflow-hidden rounded-[28px]">
        <img
          alt={restaurant.name}
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
          src={restaurant.image}
        />
        <button
          className={`absolute right-3 top-3 rounded-full border px-3 py-2 text-sm backdrop-blur ${
            isFavorite
              ? 'border-transparent bg-[var(--accent)] text-white'
              : 'border-white/40 bg-black/20 text-white'
          }`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(restaurant.id);
          }}
          type="button"
        >
          <Heart className={isFavorite ? 'fill-current' : ''} size={15} />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[var(--ink)]">{restaurant.name}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{restaurant.description}</p>
          </div>
          <span className="tag-pill shrink-0">{restaurant.category}</span>
        </div>

        <div className="grid gap-2 text-sm text-[var(--muted)] sm:grid-cols-3">
          <div className="inline-flex items-center gap-2">
            <Star className="text-amber-400" size={16} />
            <span className="font-semibold text-[var(--ink)]">{restaurant.rating.toFixed(1)}</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <WalletCards size={16} />
            <span>人均 ¥{restaurant.price}</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <MapPin size={16} />
            <span>{restaurant.distance} 米</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {restaurant.tags.map((tag) => (
            <span className="tag-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
