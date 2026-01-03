import { User } from '../interfaces';

export const MOCK_USERS: User[] = [
  {
    id: 1,
    firstName: 'Petar',
    lastName: 'Petrović',
    email: 'petar@test.com',
    phone: '0641234567',
    address: 'Beograd, Knez Mihailova 10',
    password: 'petar123',
    favoriteTypes: ['building', 'puzzle'],
    favoriteKingdoms: ['slagalice', 'vitezova-kula']
  },
  {
    id: 2,
    firstName: 'Ana',
    lastName: 'Anić',
    email: 'ana@test.com',
    phone: '0657654321',
    address: 'Novi Sad, Bulevar Oslobođenja 5',
    password: 'ana123',
    favoriteTypes: ['plush', 'book'],
    favoriteKingdoms: ['suma-figura', 'biblioteka']
  }
];
