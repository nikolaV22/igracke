import { Review } from './review.interface';

export type ToyType =
  | 'puzzle'
  | 'figure'
  | 'book'
  | 'creative'
  | 'board-game'
  | 'plush'
  | 'educational'
  | 'building';

export type Kingdom =
  | 'slagalice'
  | 'suma-figura'
  | 'biblioteka'
  | 'dvorac'
  | 'vitezova-kula'
  | 'vilinska-livada';

export type TargetGroup = 'boys' | 'girls' | 'all';

export interface Toy {
  id: number;
  name: string;
  description: string;
  type: ToyType;
  kingdom: Kingdom;
  ageMin: number;
  ageMax: number;
  targetGroup: TargetGroup;
  productionDate: Date;
  price: number;
  imageUrl: string;
  rating: number;
  reviews: Review[];
}

export const KINGDOM_NAMES: Record<Kingdom, string> = {
  'slagalice': 'Kraljevstvo Slagalica',
  'suma-figura': 'Zacarana Suma Figura',
  'biblioteka': 'Biblioteka Mudrosti',
  'dvorac': 'Dvorac Imaginacije',
  'vitezova-kula': 'Vitezova Kula',
  'vilinska-livada': 'Vilinska Livada'
};

export const KINGDOM_ICONS: Record<Kingdom, string> = {
  'slagalice': '🧩',
  'suma-figura': '🌲',
  'biblioteka': '📚',
  'dvorac': '🎭',
  'vitezova-kula': '⚔️',
  'vilinska-livada': '🧚'
};

export const TOY_TYPE_NAMES: Record<ToyType, string> = {
  'puzzle': 'Slagalica',
  'figure': 'Figura',
  'book': 'Knjiga',
  'creative': 'Kreativna',
  'board-game': 'Drustvena igra',
  'plush': 'Plisana',
  'educational': 'Edukativna',
  'building': 'Konstruktor'
};

export const TARGET_GROUP_NAMES: Record<TargetGroup, string> = {
  'boys': 'Decaci',
  'girls': 'Devojcice',
  'all': 'Svi'
};
