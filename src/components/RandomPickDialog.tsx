import { Dice5, MapPin, Sparkles, Star, WalletCards, X } from 'lucide-react';
import type { Restaurant } from '../types';

interface RandomPickDialogProps {
  restaurant: Restaurant | null;
  onClose: () => void;
  onOpenRestaurant: (restaurant: Restaurant) => void;
}

export function RandomPickDialog({
  restaurant,
  onClose,
  onOpenRestaurant,
}: RandomPickDialogProps) {
  if (!restaurant) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card max-w-xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="relative bg-[linear-gradient(135deg,#ff855f,#ffcf5c)] p-6 text-white">
          <button className="absolute right-4 top-4 rounded-full bg-white/15 p-2" onClick={onClose} type="button">
            <X size={18} />
          </button>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
            <Dice5 size={14} />
            Random Pick
          </div>
          <h2 className="mt-4 text-3xl font-black">今天就吃这家吧</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">
            它已经通过了你当前的搜索和筛选条件，这一轮不用再纠结了。
          </p>
        </div>

        <div className="space-y-5 p-6">
          <img alt={restaurant.name} className="h-56 w-full rounded-[28px] object-cover" src={restaurant.image} />
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[var(--accent)]">
                <Sparkles size={18} />
                <span className="text-sm font-semibold">命中理由</span>
              </div>
              <h3 className="mt-2 text-2xl font-black text-[var(--ink)]">{restaurant.name}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{restaurant.description}</p>
            </div>
            <span className="tag-pill">{restaurant.category}</span>
          </div>

          <div className="grid gap-3 rounded-[28px] bg-[var(--card-muted)] p-4 text-sm text-[var(--muted)] sm:grid-cols-3">
            <span className="inline-flex items-center gap-2">
              <Star className="text-amber-400" size={16} />
              {restaurant.rating.toFixed(1)} 分
            </span>
            <span className="inline-flex items-center gap-2">
              <WalletCards size={16} />
              人均 ¥{restaurant.price}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} />
              {restaurant.distance} 米
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {restaurant.tags.map((tag) => (
              <span className="tag-pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <button className="primary-button w-full justify-center" onClick={() => onOpenRestaurant(restaurant)} type="button">
              查看详情
            </button>
            <button className="secondary-button w-full justify-center !bg-[var(--card-muted)] !text-[var(--ink)]" onClick={onClose} type="button">
              继续逛逛
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
