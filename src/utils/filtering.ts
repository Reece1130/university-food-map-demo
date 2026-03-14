import type { Filters, PriceBracket, Restaurant, SortOption } from '../types';

function matchesPrice(price: number, priceBracket: PriceBracket) {
  switch (priceBracket) {
    case '0-20':
      return price <= 20;
    case '20-35':
      return price > 20 && price <= 35;
    case '35-50':
      return price > 35 && price <= 50;
    case '50+':
      return price > 50;
    default:
      return true;
  }
}

export function filterRestaurants(
  restaurants: Restaurant[],
  searchQuery: string,
  filters: Filters,
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return restaurants.filter((restaurant) => {
    const matchesQuery =
      !normalizedQuery ||
      restaurant.name.toLowerCase().includes(normalizedQuery) ||
      restaurant.category.toLowerCase().includes(normalizedQuery) ||
      restaurant.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)) ||
      restaurant.recommendedDishes.some((dish) =>
        dish.toLowerCase().includes(normalizedQuery),
      );

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(restaurant.category);

    const matchesDistance = restaurant.distance <= filters.maxDistance;
    const matchesRating = restaurant.rating >= filters.minRating;
    const matchesScenario =
      filters.scenarios.length === 0 ||
      filters.scenarios.every((scenario) =>
        restaurant.scenarios.includes(scenario),
      );

    return (
      matchesQuery &&
      matchesCategory &&
      matchesPrice(restaurant.price, filters.priceBracket) &&
      matchesDistance &&
      matchesRating &&
      matchesScenario
    );
  });
}

export function sortRestaurants(restaurants: Restaurant[], sortBy: SortOption) {
  return [...restaurants].sort((a, b) => {
    switch (sortBy) {
      case 'nearest':
        return a.distance - b.distance;
      case 'rating':
        return b.rating - a.rating || a.distance - b.distance;
      case 'popular':
        return b.popularity - a.popularity || b.rating - a.rating;
      case 'price-low':
        return a.price - b.price || b.rating - a.rating;
      default:
        return 0;
    }
  });
}

export function getRelatedRestaurants(
  target: Restaurant,
  restaurants: Restaurant[],
  limit = 3,
) {
  return restaurants
    .filter((restaurant) => restaurant.id !== target.id)
    .map((restaurant) => {
      const sharedTags = restaurant.tags.filter((tag) => target.tags.includes(tag)).length;
      const sharedScenarios = restaurant.scenarios.filter((scenario) =>
        target.scenarios.includes(scenario),
      ).length;

      const score =
        (restaurant.category === target.category ? 3 : 0) +
        sharedTags * 2 +
        sharedScenarios +
        Math.max(0, 5 - Math.abs(restaurant.price - target.price) / 10);

      return { restaurant, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.restaurant);
}
