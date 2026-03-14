import type { Filters, PriceBracket, Scenario } from '../types';

interface FilterPanelProps {
  categoryOptions: string[];
  filters: Filters;
  resultCount: number;
  scenarioOptions: Scenario[];
  onFiltersChange: (next: Filters) => void;
  onReset: () => void;
}

const priceOptions: { label: string; value: PriceBracket }[] = [
  { label: '全部价位', value: 'all' },
  { label: '¥20 以内', value: '0-20' },
  { label: '¥21-35', value: '20-35' },
  { label: '¥36-50', value: '35-50' },
  { label: '¥50+', value: '50+' },
];

export function FilterPanel({
  categoryOptions,
  filters,
  resultCount,
  scenarioOptions,
  onFiltersChange,
  onReset,
}: FilterPanelProps) {
  const toggleCategory = (category: string) => {
    const categories = filters.categories.includes(category)
      ? filters.categories.filter((item) => item !== category)
      : [...filters.categories, category];

    onFiltersChange({ ...filters, categories });
  };

  const toggleScenario = (scenario: Scenario) => {
    const scenarios = filters.scenarios.includes(scenario)
      ? filters.scenarios.filter((item) => item !== scenario)
      : [...filters.scenarios, scenario];

    onFiltersChange({ ...filters, scenarios });
  };

  return (
    <section className="panel p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">筛选器</p>
          <h2 className="section-title">把选择范围收窄到刚好能决定</h2>
        </div>
        <button className="text-sm font-semibold text-[var(--accent)]" onClick={onReset} type="button">
          重置
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--ink)]">菜系类型</span>
            <span className="text-xs text-[var(--muted)]">可多选</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categoryOptions.map((category) => (
              <button
                key={category}
                className={`filter-chip ${filters.categories.includes(category) ? 'filter-chip-active' : ''}`}
                onClick={() => toggleCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-[var(--ink)]">人均价格</p>
          <div className="flex flex-wrap gap-2">
            {priceOptions.map((option) => (
              <button
                key={option.value}
                className={`filter-chip ${filters.priceBracket === option.value ? 'filter-chip-active' : ''}`}
                onClick={() => onFiltersChange({ ...filters, priceBracket: option.value })}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[var(--ink)]">
            <span>距离范围</span>
            <span className="text-[var(--accent)]">步行 {filters.maxDistance} 米内</span>
          </div>
          <input
            className="w-full accent-[var(--accent)]"
            max={1200}
            min={100}
            onChange={(event) =>
              onFiltersChange({
                ...filters,
                maxDistance: Number(event.target.value),
              })
            }
            step={20}
            type="range"
            value={filters.maxDistance}
          />
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[var(--ink)]">
            <span>最低评分</span>
            <span className="text-[var(--accent)]">{filters.minRating.toFixed(1)} 分起</span>
          </div>
          <input
            className="w-full accent-[var(--accent)]"
            max={5}
            min={3.5}
            onChange={(event) =>
              onFiltersChange({
                ...filters,
                minRating: Number(event.target.value),
              })
            }
            step={0.1}
            type="range"
            value={filters.minRating}
          />
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--ink)]">适合场景</span>
            <span className="text-xs text-[var(--muted)]">场景命中更精准</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {scenarioOptions.map((scenario) => (
              <button
                key={scenario}
                className={`filter-chip ${filters.scenarios.includes(scenario) ? 'filter-chip-active' : ''}`}
                onClick={() => toggleScenario(scenario)}
                type="button"
              >
                {scenario}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-[var(--card-muted)] p-4 text-sm text-[var(--muted)]">
        当前筛出 <span className="font-bold text-[var(--ink)]">{resultCount}</span> 家店，
        如果还在纠结，右上角的“帮我选一家”会直接替你做决定。
      </div>
    </section>
  );
}
