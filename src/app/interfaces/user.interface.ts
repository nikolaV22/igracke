import { ToyType, Kingdom } from './toy.interface';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  favoriteTypes: ToyType[];
  favoriteKingdoms: Kingdom[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends Omit<User, 'id'> {}
