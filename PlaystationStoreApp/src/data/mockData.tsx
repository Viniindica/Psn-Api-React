import { Game, Review } from '../types';

export const mockGames: Game[] = [
  {
    id: '1',
    title: 'Marvel\'s Spider-Man 2',
    developer: 'Insomniac Games',
    publisher: 'Sony Interactive Entertainment',
    price: 349.90,
    originalPrice: 399.90,
    discount: 13,
    rating: 4.9,
    ratingCount: 12543,
    description: 'Os Spiders Peter Parker e Miles Morales retornam para uma nova aventura eletrizante.',
    longDescription: 'Experimente as simbióticas habilidades do novo Traje Negro de Peter Parker, junto com a eletrizante e explosiva jogabilidade de Miles Morales, enquanto eles enfrentam o icônico Venom e uma incrível variedade de novos e vilões clássicos do universo Spider-Man.',
    images: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/4ceee0e4ebd6d980941e3b5970c83b4c0d6bb9b5e0f6d7f8.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/4ceee0e4ebd6d980941e3b5970c83b4c0d6bb9b5e0f6d7f8.png'
    ],
    categories: ['Ação', 'Aventura', 'Super-herói'],
    size: '85 GB',
    ageRating: '16+',
    releaseDate: '2023-10-20',
    platforms: ['PS5'],
    features: ['Single Player', 'Compatibilidade com a função de vibração e efeito gatilho'],
    screenshots: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/4ceee0e4ebd6d980941e3b5970c83b4c0d6bb9b5e0f6d7f8.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/4ceee0e4ebd6d980941e3b5970c83b4c0d6bb9b5e0f6d7f8.png'
    ],
    trailer: 'https://example.com/trailer1'
  },
  {
    id: '2',
    title: 'God of War Ragnarök',
    developer: 'Santa Monica Studio',
    publisher: 'Sony Interactive Entertainment',
    price: 299.90,
    rating: 4.8,
    ratingCount: 8945,
    description: 'Kratos e Atreus embarcam em uma jornada mítica em busca de respostas.',
    longDescription: 'Junte-se a Kratos e Atreus em uma jornada profundamente emocional onde eles terão que escolher entre a segurança de sua família e a ameaça do Ragnarök que se aproxima.',
    images: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xM8cP7S6sgqdaK5mh9GF9FY.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xM8cP7S6sgqdaK5mh9GF9FY.png'
    ],
    categories: ['Ação', 'Aventura', 'RPG'],
    size: '106 GB',
    ageRating: '18+',
    releaseDate: '2022-11-09',
    platforms: ['PS5', 'PS4'],
    features: ['Single Player', 'Compatibilidade com a função de vibração e efeito gatilho'],
    screenshots: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xM8cP7S6sgqdaK5mh9GF9FY.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xM8cP7S6sgqdaK5mh9GF9FY.png'
    ]
  },
  {
    id: '3',
    title: 'The Last of Us Part I',
    developer: 'Naughty Dog',
    publisher: 'Sony Interactive Entertainment',
    price: 249.90,
    originalPrice: 299.90,
    discount: 17,
    rating: 4.7,
    ratingCount: 7563,
    description: 'Reviva a jornada emocionante de Joel e Ellie.',
    longDescription: 'Desfrute da emocionante história de sobrevivência de Joel e Ellie no mundo pós-apocalíptico de The Last of Us, agora com gráficos totalmente refeitos para PS5.',
    images: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eeoUqhp0a4RrQiXgqCrgOJrL.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eeoUqhp0a4RrQiXgqCrgOJrL.png'
    ],
    categories: ['Ação', 'Aventura', 'Drama'],
    size: '79 GB',
    ageRating: '18+',
    releaseDate: '2022-09-02',
    platforms: ['PS5'],
    features: ['Single Player', 'Compatibilidade com a função de vibração e efeito gatilho'],
    screenshots: [
      'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eeoUqhp0a4RrQiXgqCrgOJrL.png',
      'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eeoUqhp0a4RrQiXgqCrgOJrL.png'
    ]
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    userName: 'CarlosSilva',
    rating: 5,
    date: '2023-10-25',
    comment: 'Jogo incrível! Os gráficos são de outro mundo e a história é emocionante do começo ao fim.',
    helpful: 124
  },
  {
    id: '2',
    userName: 'GamerPro',
    rating: 4,
    date: '2023-10-22',
    comment: 'Muito bom, mas esperava um pouco mais no modo multiplayer.',
    helpful: 89
  }
];