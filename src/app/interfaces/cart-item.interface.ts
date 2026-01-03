import { Toy } from './toy.interface';

export type CartItemStatus = 'rezervisano' | 'pristiglo' | 'otkazano';

export interface CartItem {
  id: number;
  toy: Toy;
  status: CartItemStatus;
  quantity: number;
  dateAdded: Date;
  userRating?: number;
}

export const STATUS_NAMES: Record<CartItemStatus, string> = {
  'rezervisano': 'Rezervisano',
  'pristiglo': 'Pristiglo',
  'otkazano': 'Otkazano'
};

export const STATUS_ICONS: Record<CartItemStatus, string> = {
  'rezervisano': '⏳',
  'pristiglo': '✅',
  'otkazano': '❌'
};
