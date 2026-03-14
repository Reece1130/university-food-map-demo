import type { University, UniversityId } from '../types';

interface UniversitySelectorProps {
  selectedUniversity: UniversityId;
  universities: University[];
  onSelect: (id: UniversityId) => void;
}

export function UniversitySelector({
  selectedUniversity,
  universities,
  onSelect,
}: UniversitySelectorProps) {
  return (
    <section className="panel p-5">
      <div className="mb-4">
        <p className="eyebrow">学校切换</p>
        <h2 className="section-title">先锁定今天在哪一带觅食</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {universities.map((university) => {
          const isSelected = university.id === selectedUniversity;
          return (
            <button
              key={university.id}
              className={`rounded-3xl border px-4 py-4 text-left transition duration-200 ${
                isSelected
                  ? 'border-transparent bg-[var(--accent-soft)] shadow-[0_16px_30px_rgba(17,24,39,0.12)]'
                  : 'border-[var(--border)] bg-[var(--card-muted)] hover:-translate-y-0.5 hover:border-[var(--accent)]'
              }`}
              onClick={() => onSelect(university.id)}
              type="button"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-[var(--ink)]">{university.name}</span>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: university.accent }}
                />
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{university.tagline}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
