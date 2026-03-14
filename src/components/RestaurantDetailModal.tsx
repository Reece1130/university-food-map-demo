import { Clock3, Heart, MapPin, Sparkles, Star, Users, WalletCards, X } from 'lucide-react';
import type { Restaurant } from '../types';

interface RestaurantDetailModalProps {
  isFavorite: boolean;
  relatedRestaurants: Restaurant[];
  restaurant: Restaurant | null;
  onClose: () => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
  onToggleFavorite: (restaurantId: string) => void;
}

export function RestaurantDetailModal({
  isFavorite,
  relatedRestaurants,
  restaurant,
  onClose,
  onOpenRestaurant,
  onToggleFavorite,
}: RestaurantDetailModalProps) {
  if (!restaurant) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card max-h-[90vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button className="modal-close" onClick={onClose} type="button">
          <X size={18} />
        </button>

        <img alt={restaurant.name} className="h-72 w-full object-cover" src={restaurant.image} />

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="eyebrow">店铺详情</p>
              <h2 className="mt-1 text-3xl font-black text-[var(--ink)]">{restaurant.name}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                {restaurant.description}
              </p>
            </div>
            <button
              className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
                isFavorite
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--card-muted)] text-[var(--ink)] hover:bg-[var(--accent-soft)]'
              }`}
              onClick={() => onToggleFavorite(restaurant.id)}
              type="button"
            >
              <Heart className={isFavorite ? 'fill-current' : ''} size={16} />
              {isFavorite ? '已加入收藏' : '加入收藏'}
            </button>
          </div>

          <div className="grid gap-3 rounded-[28px] bg-[var(--card-muted)] p-5 text-sm text-[var(--muted)] sm:grid-cols-2 xl:grid-cols-4">
            <div className="inline-flex items-center gap-2">
              <Star className="text-amber-400" size={18} />
              <span>评分 {restaurant.rating.toFixed(1)}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <WalletCards size={18} />
              <span>人均 ¥{restaurant.price}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin size={18} />
              <span>距学校 {restaurant.distance} 米</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Clock3 size={18} />
              <span>{restaurant.openHours}</span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[var(--ink)]">推荐菜</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {restaurant.recommendedDishes.map((dish) => (
                    <span className="tag-pill" key={dish}>
                      {dish}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[var(--ink)]">适合场景</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {restaurant.scenarios.map((scenario) => (
                    <span className="tag-pill" key={scenario}>
                      <Users size={14} />
                      {scenario}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[var(--ink)]">用户点评摘要</h3>
                <div className="mt-3 grid gap-3">
                  {restaurant.reviewSnippets.map((snippet) => (
                    <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] px-4 py-4 text-sm leading-6 text-[var(--muted)]" key={snippet}>
                      “{snippet}”
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-5">
                <h3 className="text-lg font-bold text-[var(--ink)]">地理位置说明</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {restaurant.location.address}
                  ，从校园步行约 {Math.round(restaurant.distance / 80)} 分钟。周边通常有便利店和夜归路线，
                  晚上去也比较安心。
                </p>
              </div>

              <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-5">
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Sparkles size={18} />
                  <h3 className="text-lg font-bold text-[var(--ink)]">猜你喜欢</h3>
                </div>
                <div className="mt-4 space-y-3">
                  {relatedRestaurants.map((item) => (
                    <button
                      className="w-full rounded-2xl bg-[var(--card-muted)] px-4 py-4 text-left transition hover:-translate-y-0.5 hover:bg-[var(--accent-soft)]"
                      key={item.id}
                      onClick={() => onOpenRestaurant(item)}
                      type="button"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[var(--ink)]">{item.name}</p>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            {item.category} · ¥{item.price} · {item.distance} 米
                          </p>
                        </div>
                        <span className="tag-pill">{item.rating.toFixed(1)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
