import { Toy } from '../interfaces';

export const MOCK_TOYS: Toy[] = [
  // Kraljevstvo Slagalica (2 toys)
  {
    id: 1,
    name: 'LEGO Carobni Dvorac',
    description: 'Velicanstveni dvorac od 500 delova sa pokretnim mostom, kulama i figurama vitezova.',
    type: 'building',
    kingdom: 'slagalice',
    ageMin: 6,
    ageMax: 12,
    targetGroup: 'all',
    productionDate: new Date('2024-03-15'),
    price: 4999,
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    rating: 4.8,
    reviews: [
      { id: 1, userId: 1, userName: 'Marko', rating: 5, comment: 'Najbolja igracka ikad!', date: new Date('2024-06-10'), reviewerType: 'child' },
      { id: 2, userId: 2, userName: 'Ana (mama)', rating: 5, comment: 'Kvalitetni delovi.', date: new Date('2024-06-15'), reviewerType: 'parent' }
    ]
  },
  {
    id: 2,
    name: 'Puzzle Mapa Sveta 1000',
    description: 'Edukativna slagalica sa mapom sveta. 1000 delova za ucenje geografije.',
    type: 'puzzle',
    kingdom: 'slagalice',
    ageMin: 8,
    ageMax: 99,
    targetGroup: 'all',
    productionDate: new Date('2024-01-20'),
    price: 1899,
    imageUrl: 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=400',
    rating: 4.5,
    reviews: [
      { id: 3, userId: 3, userName: 'Petar (tata)', rating: 4, comment: 'Odlicna za porodicno druzenje.', date: new Date('2024-05-20'), reviewerType: 'parent' }
    ]
  },
  // Zacarana Suma Figura (2 toys)
  {
    id: 3,
    name: 'Vitez Hrabri Srce',
    description: 'Akciona figura viteza sa pokretnim oklopom, macem i stitom. Visina 30cm.',
    type: 'figure',
    kingdom: 'suma-figura',
    ageMin: 4,
    ageMax: 10,
    targetGroup: 'boys',
    productionDate: new Date('2024-02-10'),
    price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400',
    rating: 4.7,
    reviews: [
      { id: 4, userId: 4, userName: 'Luka', rating: 5, comment: 'Moj omiljeni vitez!', date: new Date('2024-07-01'), reviewerType: 'child' }
    ]
  },
  {
    id: 4,
    name: 'Plisani Meda Bruno',
    description: 'Mekani plisani medved sa svilenkastim krznom. Savrsen za mazenje. Visina 45cm.',
    type: 'plush',
    kingdom: 'suma-figura',
    ageMin: 0,
    ageMax: 99,
    targetGroup: 'all',
    productionDate: new Date('2024-04-05'),
    price: 1999,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    rating: 4.9,
    reviews: [
      { id: 5, userId: 5, userName: 'Mia', rating: 5, comment: 'Volim Bruna!', date: new Date('2024-08-10'), reviewerType: 'child' },
      { id: 6, userId: 6, userName: 'Jelena (mama)', rating: 5, comment: 'Bezbedno za bebe.', date: new Date('2024-08-12'), reviewerType: 'parent' }
    ]
  },
  // Biblioteka Mudrosti (2 toys)
  {
    id: 5,
    name: 'Bajke za Laku Noc',
    description: 'Kolekcija od 50 najlepsih bajki sa prelepim ilustracijama. Tvrd povez, 200 stranica.',
    type: 'book',
    kingdom: 'biblioteka',
    ageMin: 3,
    ageMax: 8,
    targetGroup: 'all',
    productionDate: new Date('2023-11-01'),
    price: 2299,
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    rating: 4.8,
    reviews: [
      { id: 7, userId: 7, userName: 'Sofija', rating: 5, comment: 'Najlepse price!', date: new Date('2024-03-15'), reviewerType: 'child' }
    ]
  },
  {
    id: 6,
    name: 'Enciklopedija Zivotinja',
    description: 'Interaktivna enciklopedija sa QR kodovima za video snimke. 300 vrsta zivotinja.',
    type: 'educational',
    kingdom: 'biblioteka',
    ageMin: 6,
    ageMax: 14,
    targetGroup: 'all',
    productionDate: new Date('2024-05-15'),
    price: 3499,
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    rating: 4.6,
    reviews: [
      { id: 8, userId: 8, userName: 'Nikola (tata)', rating: 5, comment: 'Odlicna ideja sa QR kodovima.', date: new Date('2024-07-20'), reviewerType: 'parent' }
    ]
  },
  // Dvorac Imaginacije (2 toys)
  {
    id: 7,
    name: 'Set Vodenih Boja Premium',
    description: 'Profesionalni set od 48 vodenih boja sa 3 cetkice i blokom za crtanje.',
    type: 'creative',
    kingdom: 'dvorac',
    ageMin: 5,
    ageMax: 14,
    targetGroup: 'all',
    productionDate: new Date('2024-02-28'),
    price: 1799,
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    rating: 4.7,
    reviews: [
      { id: 9, userId: 9, userName: 'Masa', rating: 5, comment: 'Prelepe boje!', date: new Date('2024-06-05'), reviewerType: 'child' }
    ]
  },
  {
    id: 8,
    name: 'Plastelin Carobnjak 24',
    description: 'Set od 24 boje plastelina sa kalupima i alatima. Ne susi se.',
    type: 'creative',
    kingdom: 'dvorac',
    ageMin: 3,
    ageMax: 10,
    targetGroup: 'all',
    productionDate: new Date('2024-06-01'),
    price: 999,
    imageUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400',
    rating: 4.4,
    reviews: [
      { id: 10, userId: 10, userName: 'Ivana (mama)', rating: 4, comment: 'Ne lepi se za tepih.', date: new Date('2024-08-01'), reviewerType: 'parent' }
    ]
  },
  // Vitezova Kula (2 toys)
  {
    id: 9,
    name: 'Monopol Junior Srbija',
    description: 'Srpska verzija popularne igre prilagodena deci. Za 2-4 igraca.',
    type: 'board-game',
    kingdom: 'vitezova-kula',
    ageMin: 6,
    ageMax: 12,
    targetGroup: 'all',
    productionDate: new Date('2024-01-10'),
    price: 2799,
    imageUrl: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=400',
    rating: 4.5,
    reviews: [
      { id: 11, userId: 11, userName: 'Stefan', rating: 5, comment: 'Igramo svake nedelje!', date: new Date('2024-04-10'), reviewerType: 'child' }
    ]
  },
  {
    id: 10,
    name: 'UNO Karte Deluxe',
    description: 'Luksuzno izdanje UNO karata sa metalnom kutijom. Ukljucuje posebne karte.',
    type: 'board-game',
    kingdom: 'vitezova-kula',
    ageMin: 5,
    ageMax: 99,
    targetGroup: 'all',
    productionDate: new Date('2024-03-20'),
    price: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=400',
    rating: 4.8,
    reviews: [
      { id: 12, userId: 12, userName: 'Milica', rating: 5, comment: 'UNO je najbolja igra!', date: new Date('2024-05-05'), reviewerType: 'child' }
    ]
  },
  // Vilinska Livada (2 toys)
  {
    id: 11,
    name: 'Muzicka Gusenica',
    description: 'Interaktivna gusenica sa svetlima i melodijama. Bezbedni materijali.',
    type: 'educational',
    kingdom: 'vilinska-livada',
    ageMin: 0,
    ageMax: 3,
    targetGroup: 'all',
    productionDate: new Date('2024-04-15'),
    price: 1499,
    imageUrl: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400',
    rating: 4.7,
    reviews: [
      { id: 13, userId: 13, userName: 'Maja (mama)', rating: 5, comment: 'Beba je odusevljena!', date: new Date('2024-07-15'), reviewerType: 'parent' }
    ]
  },
  {
    id: 12,
    name: 'Mekane Kocke ABC',
    description: 'Set od 12 mekih kocki sa slovima i brojevima. Bezbedne za zvakanje.',
    type: 'building',
    kingdom: 'vilinska-livada',
    ageMin: 0,
    ageMax: 3,
    targetGroup: 'all',
    productionDate: new Date('2024-05-20'),
    price: 899,
    imageUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400',
    rating: 4.6,
    reviews: [
      { id: 14, userId: 14, userName: 'Tamara (mama)', rating: 5, comment: 'Mekane i bezbedne.', date: new Date('2024-08-05'), reviewerType: 'parent' }
    ]
  }
];
