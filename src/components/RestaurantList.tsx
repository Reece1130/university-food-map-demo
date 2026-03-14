import { SearchX } from 'lucide-react';
import type { Restaurant } from '../types';
import { RestaurantCard } from './RestaurantCard';

interface RestaurantListProps {
  favorites: string[];
  restaurants: Restaurant[];
  selectedRestaurantId: string | null;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onToggleFavorite: (restaurantId: string) => void;
}

export function RestaurantList({
  favorites,
  restaurants,
  selectedRestaurantId,
  onOpenRestaurant,
  onToggleFavorite,
}: RestaurantListProps) {
  if (restaurants.length === 0) {
    return (
      <section className="panel flex min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="rounded-full bg-[var(--accent-soft)] p-4 text-[var(--accent)]">
          <SearchX size={28} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--ink)]">这一轮筛选有点严格</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
            试试放宽距离、降低评分门槛，或者换一个学校看看。你也可以直接清空筛选，让地图重新热闹起来。
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          isFavorite={favorites.includes(restaurant.id)}
          isSelected={restaurant.id === selectedRestaurantId}
          key={restaurant.id}
          onOpen={onOpenRestaurant}
          onToggleFavorite={onToggleFavorite}
          restaurant={restaurant}
        />
      ))}
    </section>
  );
}
