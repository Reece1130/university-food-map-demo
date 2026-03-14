import { startTransition, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { FilterPanel } from './components/FilterPanel';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Header } from './components/Header';
import { MapView } from './components/MapView';
import { RandomPickDialog } from './components/RandomPickDialog';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';
import { RestaurantList } from './components/RestaurantList';
import { SearchBar } from './components/SearchBar';
import { SortBar } from './components/SortBar';
import { UniversitySelector } from './components/UniversitySelector';
import { categoryOptions, restaurants, scenarioOptions, universities } from './data/restaurants';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Filters, Restaurant, SortOption, UniversityId } from './types';
import { filterRestaurants, getRelatedRestaurants, sortRestaurants } from './utils/filtering';

const defaultFilters: Filters = {
  categories: [],
  priceBracket: 'all',
  maxDistance: 1200,
  minRating: 4.0,
  scenarios: [],
};

function App() {
  const [selectedUniversity, setSelectedUniversity] = useState<UniversityId>('qinghe');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortOption>('nearest');
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    'university-food-map:favorites',
    [],
  );
  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>(
    'university-food-map:theme',
    false,
  );
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [randomPick, setRandomPick] = useState<Restaurant | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [highlightedRestaurantId, setHighlightedRestaurantId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const currentUniversity = useMemo(
    () => universities.find((university) => university.id === selectedUniversity) ?? universities[0],
    [selectedUniversity],
  );

  const currentRestaurants = useMemo(
    () => restaurants.filter((restaurant) => restaurant.university === selectedUniversity),
    [selectedUniversity],
  );

  const filteredRestaurants = useMemo(
    () => filterRestaurants(currentRestaurants, deferredSearch, filters),
    [currentRestaurants, deferredSearch, filters],
  );

  const sortedRestaurants = useMemo(
    () => sortRestaurants(filteredRestaurants, sortBy),
    [filteredRestaurants, sortBy],
  );

  const favoriteRestaurants = useMemo(
    () => restaurants.filter((restaurant) => favorites.includes(restaurant.id)),
    [favorites],
  );

  const relatedRestaurants = useMemo(() => {
    if (!selectedRestaurant) {
      return [];
    }

    return getRelatedRestaurants(selectedRestaurant, currentRestaurants);
  }, [currentRestaurants, selectedRestaurant]);

  useEffect(() => {
    if (!sortedRestaurants.some((restaurant) => restaurant.id === highlightedRestaurantId)) {
      setHighlightedRestaurantId(sortedRestaurants[0]?.id ?? null);
    }
  }, [highlightedRestaurantId, sortedRestaurants]);

  const handleSelectUniversity = (nextUniversity: UniversityId) => {
    startTransition(() => {
      setSelectedUniversity(nextUniversity);
      setSelectedRestaurant(null);
      setRandomPick(null);
      setHighlightedRestaurantId(null);
    });
  };

  const handleToggleFavorite = (restaurantId: string) => {
    setFavorites((current) =>
      current.includes(restaurantId)
        ? current.filter((id) => id !== restaurantId)
        : [...current, restaurantId],
    );
  };

  const handleOpenRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setHighlightedRestaurantId(restaurant.id);
  };

  const handleOpenFavoriteRestaurant = (restaurant: Restaurant) => {
    setSelectedUniversity(restaurant.university);
    setSelectedRestaurant(restaurant);
    setHighlightedRestaurantId(restaurant.id);
    setRandomPick(null);
    setIsFavoritesOpen(false);
  };

  const handleRandomPick = () => {
    if (sortedRestaurants.length === 0) {
      setRandomPick(null);
      return;
    }

    const randomRestaurant =
      sortedRestaurants[Math.floor(Math.random() * sortedRestaurants.length)];
    setRandomPick(randomRestaurant);
    setHighlightedRestaurantId(randomRestaurant.id);
  };

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      <div className="page-shell">
        <Header
          favoriteCount={favorites.length}
          isDarkMode={isDarkMode}
          onOpenFavorites={() => setIsFavoritesOpen(true)}
          onRandomPick={handleRandomPick}
          onToggleTheme={() => setIsDarkMode((value) => !value)}
        />

        <main className="mt-6 space-y-6">
          <UniversitySelector
            onSelect={handleSelectUniversity}
            selectedUniversity={selectedUniversity}
            universities={universities}
          />

          <section className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
            <div className="space-y-6">
              <SearchBar onChange={setSearchQuery} value={searchQuery} />
              <FilterPanel
                categoryOptions={categoryOptions}
                filters={filters}
                onFiltersChange={setFilters}
                onReset={() => setFilters(defaultFilters)}
                resultCount={sortedRestaurants.length}
                scenarioOptions={scenarioOptions}
              />
              <section className="panel p-5">
                <p className="eyebrow">校园状态</p>
                <h2 className="section-title">{currentUniversity.tagline}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {currentUniversity.studentMood}
                </p>
              </section>
            </div>

            <div className="space-y-6">
              <MapView
                onSelectRestaurant={handleOpenRestaurant}
                restaurants={sortedRestaurants}
                selectedRestaurantId={highlightedRestaurantId}
                university={currentUniversity}
              />
              <SortBar
                onSortChange={setSortBy}
                resultCount={sortedRestaurants.length}
                sortBy={sortBy}
              />
              <RestaurantList
                favorites={favorites}
                onOpenRestaurant={handleOpenRestaurant}
                onToggleFavorite={handleToggleFavorite}
                restaurants={sortedRestaurants}
                selectedRestaurantId={highlightedRestaurantId}
              />
            </div>
          </section>
        </main>
      </div>

      <RestaurantDetailModal
        isFavorite={selectedRestaurant ? favorites.includes(selectedRestaurant.id) : false}
        onClose={() => setSelectedRestaurant(null)}
        onOpenRestaurant={handleOpenRestaurant}
        onToggleFavorite={handleToggleFavorite}
        relatedRestaurants={relatedRestaurants}
        restaurant={selectedRestaurant}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        onOpenRestaurant={handleOpenFavoriteRestaurant}
        onToggleFavorite={handleToggleFavorite}
        restaurants={favoriteRestaurants}
      />

      <RandomPickDialog
        onClose={() => setRandomPick(null)}
        onOpenRestaurant={(restaurant) => {
          setRandomPick(null);
          handleOpenRestaurant(restaurant);
        }}
        restaurant={randomPick}
      />
    </div>
  );
}

export default App;
