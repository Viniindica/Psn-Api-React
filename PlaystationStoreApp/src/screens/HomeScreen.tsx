import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, View, Dimensions, RefreshControl } from 'react-native';
import { Text, useTheme, Card, ActivityIndicator, Button } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, Game } from './../../index'; 
import Header from '../components/Header';
import GameCard from '../components/GameCard';
import { useApp } from '../context/AppContext';

type Props = StackScreenProps<RootStackParamList, 'Home'>;

const { width } = Dimensions.get('window');

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { 
    games, 
    loading, 
    searchResults, 
    searchQuery,
    searchGames, 
    clearSearch, 
    loadGames,
    setSearchQuery 
  } = useApp();
  
  const [refreshing, setRefreshing] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState('');

  const isSearching = searchQuery.length > 0;
  const displayedGames = isSearching ? searchResults : games;

  // Sincronizar busca local com o contexto
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const handleGamePress = (game: Game) => {
    navigation.navigate('Details', { gameId: game.id });
  };

  const handleSearch = (query: string) => {
    setLocalSearchQuery(query);
    if (query.trim()) {
      searchGames(query);
    } else {
      clearSearch();
    }
  };

  const handleClearSearch = () => {
    setLocalSearchQuery('');
    clearSearch();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadGames();
    setRefreshing(false);
  };

  const renderPromoBanner = () => (
    <Card style={[styles.promoBanner, { backgroundColor: theme.colors.primary }]}>
      <Card.Content style={styles.promoContent}>
        <Text variant="headlineSmall" style={styles.promoTitle}>
          🎮 PlayStation Store
        </Text>
        <Text variant="bodyLarge" style={styles.promoText}>
          Os melhores jogos para PS5 e PS4
        </Text>
        <Text variant="bodyMedium" style={styles.promoSubtext}>
          Descontos exclusivos e lançamentos
        </Text>
      </Card.Content>
    </Card>
  );

  const renderSectionHeader = () => (
    <View style={styles.sectionHeader}>
      <Text variant="titleLarge" style={styles.sectionTitle}>
        {isSearching ? `Resultados para "${searchQuery}"` : 'Jogos em Destaque'}
      </Text>
      <Text variant="bodyMedium" style={styles.sectionSubtitle}>
        {isSearching ? `${searchResults.length} jogos encontrados` : `${games.length} jogos disponíveis`}
      </Text>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      {isSearching ? (
        <>
          <Text variant="headlineMedium" style={styles.emptyEmoji}>🔍</Text>
          <Text variant="titleMedium" style={styles.emptyTitle}>
            Nenhum jogo encontrado
          </Text>
          <Text variant="bodyLarge" style={styles.emptyText}>
            Não encontramos resultados para "{searchQuery}"
          </Text>
          <Button 
            mode="contained" 
            onPress={handleClearSearch}
            style={styles.emptyButton}
            icon="close"
          >
            Limpar Busca
          </Button>
        </>
      ) : (
        <>
          <Text variant="headlineMedium" style={styles.emptyEmoji}>🎮</Text>
          <Text variant="titleMedium" style={styles.emptyTitle}>
            Nenhum jogo disponível
          </Text>
          <Text variant="bodyLarge" style={styles.emptyText}>
            {loading ? 'Carregando jogos...' : 'Tente recarregar a lista'}
          </Text>
          {!loading && (
            <Button 
              mode="contained" 
              onPress={loadGames}
              style={styles.emptyButton}
              icon="reload"
            >
              Recarregar
            </Button>
          )}
        </>
      )}
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text variant="bodyLarge" style={styles.loadingText}>
        {isSearching ? `Buscando "${searchQuery}"...` : 'Carregando jogos...'}
      </Text>
    </View>
  );

  if (loading && games.length === 0 && !isSearching) {
    return (
      <View style={styles.container}>
        <Header 
          title="PlayStation Store" 
          subtitle="Carregando..."
          showSearch={true}
          onSearch={handleSearch}
        />
        {renderLoadingState()}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header 
        title="PlayStation Store" 
        subtitle={isSearching ? "Buscar jogos" : "Bem-vindo de volta!"}
        showSearch={true}
        onSearch={handleSearch}
      />

      <FlatList
        data={displayedGames}
        renderItem={({ item }) => (
          <GameCard game={item} onPress={handleGamePress} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={1}
        contentContainerStyle={[
          styles.listContent,
          displayedGames.length === 0 && styles.emptyListContent
        ]}
        ListHeaderComponent={
          displayedGames.length > 0 ? (
            <View>
              {!isSearching && renderPromoBanner()}
              {renderSectionHeader()}
            </View>
          ) : null
        }
        ListEmptyComponent={renderEmptyState()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  promoBanner: {
    margin: 16,
    marginBottom: 8,
  },
  promoContent: {
    alignItems: 'center',
  },
  promoTitle: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  promoText: {
    color: 'white',
    fontWeight: '600',
    marginBottom: 2,
    textAlign: 'center',
  },
  promoSubtext: {
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#003087',
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: '#666',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    minHeight: 300,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#666',
    lineHeight: 20,
  },
  emptyButton: {
    borderRadius: 8,
  },
});

export default HomeScreen;