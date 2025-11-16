import React, { createContext, useContext, useState, useEffect } from 'react';
import { Game } from './../../index';
import { apiService, PSNApiGame, convertApiGameToGame } from '../services/api';

interface AppContextType {
  games: Game[];
  cart: Game[];
  favorites: Game[];
  loading: boolean;
  searchResults: Game[];
  searchQuery: string;
  addToCart: (game: Game) => void;
  removeFromCart: (gameId: string) => void;
  addToFavorites: (game: Game) => void;
  removeFromFavorites: (gameId: string) => void;
  searchGames: (query: string) => void;
  clearSearch: () => void;
  loadGames: () => void;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [games, setGames] = useState<Game[]>([]);
  const [cart, setCart] = useState<Game[]>([]);
  const [favorites, setFavorites] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Game[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const loadGames = async () => {
    setLoading(true);
    try {
      console.log('🎮 Iniciando carregamento de jogos reais...');
      const apiGames = await apiService.getGames();
      console.log(`✅ Sucesso! ${apiGames.length} jogos reais carregados`);
      
      const convertedGames = apiGames.map(convertApiGameToGame);
      setGames(convertedGames);
      
    } catch (error) {
      console.error('❌ Erro ao carregar jogos:', error);
      // Em caso de erro, usar os jogos reais da própria API
      const realGames = apiService.getRealGamesData();
      const convertedGames = realGames.map(convertApiGameToGame);
      setGames(convertedGames);
    } finally {
      setLoading(false);
    }
  };

  const searchGames = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchQuery('');
      return;
    }

    setLoading(true);
    setSearchQuery(query);
    
    try {
      console.log(`🔍 Buscando jogos reais: "${query}"`);
      const apiGames = await apiService.searchGames(query);
      const convertedGames = apiGames.map(convertApiGameToGame);
      
      console.log(`✅ ${convertedGames.length} jogos reais encontrados para "${query}"`);
      setSearchResults(convertedGames);
      
    } catch (error) {
      console.error('❌ Erro na busca:', error);
      // Fallback: buscar nos jogos já carregados
      const filteredGames = games.filter(game =>
        game.title.toLowerCase().includes(query.toLowerCase())
      );
      console.log(`🔄 Fallback: ${filteredGames.length} jogos encontrados localmente`);
      setSearchResults(filteredGames);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchResults([]);
    setSearchQuery('');
  };

  const addToCart = (game: Game) => {
    setCart(prev => {
      const isAlreadyInCart = prev.some(item => item.id === game.id);
      if (isAlreadyInCart) {
        console.log(`🛒 Jogo "${game.title}" já está no carrinho`);
        return prev;
      }
      console.log(`🛒 Adicionado ao carrinho: "${game.title}"`);
      return [...prev, game];
    });
  };

  const removeFromCart = (gameId: string) => {
    setCart(prev => {
      const updatedCart = prev.filter(game => game.id !== gameId);
      const removedGame = prev.find(game => game.id === gameId);
      if (removedGame) {
        console.log(`🗑️ Removido do carrinho: "${removedGame.title}"`);
      }
      return updatedCart;
    });
  };

  const addToFavorites = (game: Game) => {
    setFavorites(prev => {
      const isAlreadyInFavorites = prev.some(item => item.id === game.id);
      if (isAlreadyInFavorites) {
        console.log(`❤️ Jogo "${game.title}" já está nos favoritos`);
        return prev;
      }
      console.log(`❤️ Adicionado aos favoritos: "${game.title}"`);
      return [...prev, game];
    });
  };

  const removeFromFavorites = (gameId: string) => {
    setFavorites(prev => {
      const updatedFavorites = prev.filter(game => game.id !== gameId);
      const removedGame = prev.find(game => game.id === gameId);
      if (removedGame) {
        console.log(`💔 Removido dos favoritos: "${removedGame.title}"`);
      }
      return updatedFavorites;
    });
  };

  // Carregar jogos quando o app iniciar
  useEffect(() => {
    loadGames();
  }, []);

  // Log quando o carrinho ou favoritos mudarem
  useEffect(() => {
    console.log(`🛒 Carrinho atualizado: ${cart.length} itens`);
  }, [cart]);

  useEffect(() => {
    console.log(`❤️ Favoritos atualizados: ${favorites.length} itens`);
  }, [favorites]);

  return (
    <AppContext.Provider value={{
      games,
      cart,
      favorites,
      loading,
      searchResults,
      searchQuery,
      addToCart,
      removeFromCart,
      addToFavorites,
      removeFromFavorites,
      searchGames,
      clearSearch,
      loadGames,
      setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};