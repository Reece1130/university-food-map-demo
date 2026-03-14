import { Heart, MoonStar, Sparkles, SunMedium } from 'lucide-react';

interface HeaderProps {
  favoriteCount: number;
  isDarkMode: boolean;
  onOpenFavorites: () => void;
  onRandomPick: () => void;
  onToggleTheme: () => void;
}

export function Header({
  favoriteCount,
  isDarkMode,
  onOpenFavorites,
  onRandomPick,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="glass-panel overflow-hidden px-6 py-6 sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_36%)]" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-white/90 uppercase">
            Campus Food Decision Tool
          </p>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            大学城美食地图
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            把学校周边值得吃、适合吃、现在就能去吃的店都收进一张地图里。
            少一点纠结，多一点刚好适合今天的那一口。
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-3">
          <button className="secondary-button" onClick={onToggleTheme} type="button">
            {isDarkMode ? <SunMedium size={18} /> : <MoonStar size={18} />}
            {isDarkMode ? '浅色模式' : '深色模式'}
          </button>
          <button className="secondary-button" onClick={onOpenFavorites} type="button">
            <Heart size={18} />
            我的收藏
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{favoriteCount}</span>
          </button>
          <button className="primary-button" onClick={onRandomPick} type="button">
            <Sparkles size={18} />
            帮我选一家
          </button>
        </div>
      </div>
    </header>
  );
}
