import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <section className="panel p-5">
      <div className="mb-4">
        <p className="eyebrow">搜索</p>
        <h2 className="section-title">按店名、菜系或标签快速找店</h2>
      </div>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          size={18}
        />
        <input
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card-muted)] py-3 pl-11 pr-12 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:bg-[var(--card)]"
          onChange={(event) => onChange(event.target.value)}
          placeholder="例如：火锅、奶茶、排队少、适合约会"
          value={value}
        />
        {value ? (
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-[var(--muted)] transition hover:bg-black/5 hover:text-[var(--ink)]"
            onClick={() => onChange('')}
            type="button"
          >
            <X size={16} />
          </button>
        ) : null}
      </div>
    </section>
  );
}
