export type UniversityId = 'qinghe' | 'xinghai' | 'donglin' | 'yunxi';

export type SortOption =
  | 'nearest'
  | 'rating'
  | 'popular'
  | 'price-low';

export type PriceBracket = 'all' | '0-20' | '20-35' | '35-50' | '50+';

export type Scenario =
  | '一个人吃'
  | '宿舍聚餐'
  | '约会'
  | '夜宵'
  | '赶时间';

export interface University {
  id: UniversityId;
  name: string;
  shortName: string;
  tagline: string;
  accent: string;
  studentMood: string;
  center: {
    lat: number;
    lng: number;
  };
}

export interface Restaurant {
  id: string;
  name: string;
  university: UniversityId;
  category: string;
  price: number;
  rating: number;
  distance: number;
  tags: string[];
  description: string;
  image: string;
  openHours: string;
  recommendedDishes: string[];
  scenarios: Scenario[];
  popularity: number;
  reviewSnippets: string[];
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  mapPosition: {
    x: number;
    y: number;
  };
}

export interface Filters {
  categories: string[];
  priceBracket: PriceBracket;
  maxDistance: number;
  minRating: number;
  scenarios: Scenario[];
}
