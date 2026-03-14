import type { SortOption } from '../types';

interface SortBarProps {
  resultCount: number;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
}

const sortOptions: { label: string; value: SortOption }[] = [
  { label: '离我最近', value: 'nearest' },
  { label: '评分最高', value: 'rating' },
  { label: '最受欢迎', value: 'popular' },
  { label: '价格从低到高', value: 'price-low' },
];

export function SortBar({ resultCount, sortBy, onSortChange }: SortBarProps) {
  return (
    <div className="panel flex flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="eyebrow">排序与结果</p>
        <p className="text-sm text-[var(--muted)]">
          一共找到 <span className="font-bold text-[var(--ink)]">{resultCount}</span> 家符合条件的店
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {sortOptions.map((option) => (
          <button
            key={option.value}
            className={`filter-chip ${sortBy === option.value ? 'filter-chip-active' : ''}`}
            onClick={() => onSortChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
