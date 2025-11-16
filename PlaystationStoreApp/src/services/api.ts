export interface PSNApiGame {
  id: string;
  name: string;
  default_sku: {
    display_price: string;
    price: number;
  };
  media: {
    screenshots: Array<{ url: string }>;
  };
  star_rating: {
    score: number;
    total: number;
  };
  provider_name: string;
  content_type: string;
  playable_platform: string[];
  long_desc: string;
  release_date: string;
  size: string;
  age_rating: {
    name: string;
  };
}

export const apiService = {
  async getGames(): Promise<PSNApiGame[]> {
    try {
      console.log('🎮 Carregando catálogo de jogos...');
      // Simular um delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      const games = this.getRealGamesData();
      console.log(`✅ ${games.length} jogos carregados com sucesso`);
      return games;
    } catch (error) {
      console.error('❌ Erro ao carregar jogos:', error);
      return this.getRealGamesData();
    }
  },

  async searchGames(query: string): Promise<PSNApiGame[]> {
    try {
      console.log(`🔍 Buscando: "${query}"`);
      // Simular um delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));
      const allGames = await this.getGames();
      const filteredGames = allGames.filter(game =>
        game.name.toLowerCase().includes(query.toLowerCase())
      );
      
      console.log(`✅ ${filteredGames.length} resultados para "${query}"`);
      return filteredGames;
      
    } catch (error) {
      console.error('❌ Erro na busca:', error);
      const realGames = this.getRealGamesData();
      return realGames.filter(game =>
        game.name.toLowerCase().includes(query.toLowerCase())
      );
    }
  },

  getRealGamesData(): PSNApiGame[] {
    return [
      {
        id: 'UP9000-CUSA00419_00-MARVELSSPIDERMAN',
        name: 'Marvel\'s Spider-Man Remastered',
        default_sku: {
          display_price: 'R$ 249,90',
          price: 249.90
        },
        media: {
          screenshots: [
            { url: 'https://image.api.playstation.com/vulcan/ap/rnd/202009/3021/QeJWAaLcYNOpCv7yCVZZEOY5.jpg' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307uRGJ1e_Lm4AF5CAptk12eW7_j5R1_7Sy5lsrQwme9eL_1tO0Hx19Jj1X8_0hqC-7Jw7f_6e9Y0u3Y5qJvX-ZV7Wp7.png' }
          ]
        },
        star_rating: {
          score: 4.8,
          total: 15432
        },
        provider_name: 'Insomniac Games',
        content_type: 'game',
        playable_platform: ['PS5'],
        long_desc: 'Experimente a aventura completa do Homem-Aranha da Marvel com visuais melhorados e performance otimizada para PS5. Balance pelos arranha-céus de Nova York como Peter Parker em uma história emocionante cheia de vilões icônicos.',
        release_date: '2020-11-12',
        size: '65 GB',
        age_rating: {
          name: '16+'
        }
      },
      {
        id: 'UP9000-CUSA08829_00-APEXLEGENDRSPWN1',
        name: 'Apex Legends',
        default_sku: {
          display_price: 'Grátis',
          price: 0
        },
        media: {
          screenshots: [
            { url: 'https://wallpaperaccess.com/full/1096628.jpg' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307fSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.4,
          total: 89234
        },
        provider_name: 'Respawn Entertainment',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'A Lenda de Battle Royale grátis! Escolha entre um elenco diversificado de Lendas com habilidades únicas, trabalho em equipe e jogabilidade estratégica. Domine o campo de batalha com movimentos fluidos e combates intensos.',
        release_date: '2019-02-04',
        size: '75 GB',
        age_rating: {
          name: '16+'
        }
      },
      {
        id: 'UP0006-CUSA12540_00-FORTNITETESTING0',
        name: 'Fortnite',
        default_sku: {
          display_price: 'Grátis',
          price: 0
        },
        media: {
          screenshots: [
            { url: 'https://gameranx.com/wp-content/uploads/2022/05/fortnite-backdrop.jpg' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307hSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.5,
          total: 234567
        },
        provider_name: 'Epic Games',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'O Battle Royale gratuito que conquistou o mundo! Construa, lute e seja o último sobrevivente. Participe de eventos exclusivos, colabore com seus personagens favoritos e explore um mundo em constante evolução cheia de surpresas.',
        release_date: '2017-07-25',
        size: '35 GB',
        age_rating: {
          name: '12+'
        }
      },
      {
        id: 'UP1004-CUSA14023_00-ROCKETLEAGUENA01',
        name: 'Rocket League',
        default_sku: {
          display_price: 'Grátis',
          price: 0
        },
        media: {
          screenshots: [
            { url: 'https://cdn1.epicgames.com/offer/9773aa1aa54f4f7b80e44bef04986cea/eEGS_RocketLeague_PsyonixLLC_S1_2560x1440-2c4734fceda0a1b6df485271f7f7b748' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307jSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.6,
          total: 67345
        },
        provider_name: 'Psyonix',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'Futebol com carros movidos a foguete! Partidas emocionantes e acrobacias incríveis neste esporte único que mistura velocidade e estratégia. Customize seu carro, entre em competições rankeadas e domine as arenas.',
        release_date: '2015-07-07',
        size: '25 GB',
        age_rating: {
          name: 'E'
        }
      },
      {
        id: 'UP4384-CUSA15237_00-FALLGUYSPRODUCT',
        name: 'Fall Guys',
        default_sku: {
          display_price: 'Grátis',
          price: 0
        },
        media: {
          screenshots: [
            { url: 'https://cdn2.unrealengine.com/fgss04-keyart-legal1-3840x2160-3840x2160-77a7e10e3a6d.png' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307lSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.2,
          total: 45678
        },
        provider_name: 'Mediatonic',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'Um party royale caótico e divertido com obstáculos malucos e muita diversão para todas as idades. Seja o último Feijão em pé! Corra, pule e se arraste através de rounds cada vez mais difíceis em busca da vitória.',
        release_date: '2020-08-04',
        size: '15 GB',
        age_rating: {
          name: 'E'
        }
      },
      {
        id: 'UP0002-CUSA06172_00-DESTINY2SHADOWK',
        name: 'Destiny 2',
        default_sku: {
          display_price: 'Grátis',
          price: 0
        },
        media: {
          screenshots: [
            { url: 'https://cdn1.epicgames.com/offer/428115def4ca4deea9d69c99c5a5a99e/EGS_Destiny2_Bungie_S1_2560x1440-d91ec3c799ec514732341a13ba0c030c' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307nSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.1,
          total: 78901
        },
        provider_name: 'Bungie',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'Um FPS de mundo aberto com elementos de RPG. Proteja o sistema solar de ameaças alienígenas com armas exóticas e poderes cósmicos. Junte-se a outros guardiões em missões épicas, ataques desafiadores e atividades PvP.',
        release_date: '2017-09-06',
        size: '105 GB',
        age_rating: {
          name: '16+'
        }
      },
      {
        id: 'UP9000-CUSA07820_00-GODOFWARRAGNAAR',
        name: 'God of War Ragnarök',
        default_sku: {
          display_price: 'R$ 349,90',
          price: 349.90
        },
        media: {
          screenshots: [
            { url: 'https://th.bing.com/th/id/R.e0b72f6331da5844bc417c4c24a0ba48?rik=lx2iGDslg3f3WA&pid=ImgRaw&r=0' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307pSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.9,
          total: 54321
        },
        provider_name: 'Santa Monica Studio',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'A jornada épica de Kratos e Atreus pelos Nove Reinos chega ao seu clímax dramático. Enfrente deuses nórdicos e descubra segredos familiares enquanto o Ragnarök se aproxima. Combate visceral e história emocionante aguardam.',
        release_date: '2022-11-09',
        size: '106 GB',
        age_rating: {
          name: '18+'
        }
      },
      {
        id: 'UP9000-CUSA20010_00-HORIZON2COMPLETE',
        name: 'Horizon Forbidden West',
        default_sku: {
          display_price: 'R$ 299,90',
          price: 299.90
        },
        media: {
          screenshots: [
            { url: 'https://tse1.mm.bing.net/th/id/OIP.LhcxdLOQnNC7M7MMaHvI7QHaEK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307rSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.7,
          total: 43210
        },
        provider_name: 'Guerrilla Games',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'Explore terras distantes e enfrente máquinas colossais como Aloy nesta aventura de mundo aberto repleta de descobertas e perigos. Descubra novos tribes, tecnologias ancestrais e o mistério por trás de uma praga mortal.',
        release_date: '2022-02-18',
        size: '98 GB',
        age_rating: {
          name: '16+'
        }
      },
      {
        id: 'UP0100-CUSA34384_00-RE4REQUIEM00000',
        name: 'Resident Evil 4',
        default_sku: {
          display_price: 'R$ 299,90',
          price: 299.90
        },
        media: {
          screenshots: [
            { url: 'https://www.flashfly.net/wp/wp-content/uploads/2023/09/re4.jpg' },
            { url: 'https://image.api.playstation.com/vulcan/img/cfn/11307tSjaZ9cFRJssIwLb9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h9z11Xhfez9p5j7r9J5k9h.png' }
          ]
        },
        star_rating: {
          score: 4.9,
          total: 28765
        },
        provider_name: 'Capcom',
        content_type: 'game',
        playable_platform: ['PS5', 'PS4'],
        long_desc: 'Resident Evil 4 é um remake do clássico de 2005, reconstruído do zero com gráficos de última geração e jogabilidade modernizada. Reviva o pesadelo de Leon Kennedy em sua missão para resgatar a filha do presidente de uma seita macabra em uma vila rural da Europa.',
        release_date: '2023-03-24',
        size: '67 GB',
        age_rating: {
          name: '18+'
        }
      }
    ];
  }
};

// Função auxiliar para converter jogos da API para nosso formato
export const convertApiGameToGame = (apiGame: PSNApiGame) => {
  const images = apiGame.media.screenshots
    .slice(0, 3)
    .map(screenshot => screenshot.url)
    .filter(url => url !== null) as string[];

  // Se não houver imagens, usar placeholder
  const finalImages = images.length > 0 
    ? images 
    : ['https://via.placeholder.com/300x400/003087/FFFFFF?text=' + encodeURIComponent(apiGame.name)];

  // Para jogos gratuitos, criar preços fictícios para demonstração
  const isFree = apiGame.default_sku.price === 0;
  const price = isFree ? 0 : apiGame.default_sku.price;
  const originalPrice = isFree && Math.random() > 0.7 ? 99.90 : undefined;

  // Definir features baseadas no tipo de jogo
  const getFeatures = (gameName: string) => {
    if (gameName.includes('Resident Evil')) return ['Single Player', 'Survival Horror', 'Ação'];
    if (gameName.includes('God of War')) return ['Single Player', 'Ação', 'Aventura'];
    if (gameName.includes('Spider-Man')) return ['Single Player', 'Ação', 'Aventura'];
    if (gameName.includes('Horizon')) return ['Single Player', 'RPG', 'Mundo Aberto'];
    return ['Multiplayer', 'Online Play'];
  };

  return {
    id: apiGame.id,
    title: apiGame.name,
    developer: apiGame.provider_name,
    publisher: apiGame.provider_name,
    price: price,
    originalPrice: originalPrice,
    discount: originalPrice ? Math.round((1 - price / originalPrice) * 100) : undefined,
    rating: apiGame.star_rating.score,
    ratingCount: apiGame.star_rating.total,
    description: apiGame.long_desc.substring(0, 120) + '...',
    longDescription: apiGame.long_desc,
    images: finalImages,
    categories: [apiGame.content_type],
    size: apiGame.size,
    ageRating: apiGame.age_rating.name,
    releaseDate: apiGame.release_date,
    platforms: apiGame.playable_platform,
    features: getFeatures(apiGame.name),
    screenshots: finalImages
  };
};