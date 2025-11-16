import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, Image, Linking, Alert } from 'react-native';
import { Text, Button, Chip, Card, useTheme, Appbar, ActivityIndicator, Snackbar } from 'react-native-paper';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from './../../index';
import Header from '../components/Header';
import Rating from '../components/Rating';
import { useApp } from '../context/AppContext';

type Props = StackScreenProps<RootStackParamList, 'Details'>;

const DetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { gameId } = route.params;
  const theme = useTheme();
  const { games, cart, favorites, addToCart, removeFromCart, addToFavorites, removeFromFavorites } = useApp();
  
  const [game, setGame] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const foundGame = games.find(g => g.id === gameId);
    if (foundGame) {
      setGame(foundGame);
    }
    setLoading(false);
  }, [gameId, games]);

  const isInCart = cart.some(item => item.id === gameId);
  const isInFavorites = favorites.some(item => item.id === gameId);

  const formatPrice = (price: number) => {
    if (!price || price === 0) return 'Grátis';
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const handleAddToCart = () => {
    if (game) {
      if (isInCart) {
        removeFromCart(gameId);
        setSnackbarMessage('Jogo removido do carrinho');
      } else {
        addToCart(game);
        setSnackbarMessage('Jogo adicionado ao carrinho!');
      }
      setSnackbarVisible(true);
    }
  };

  const handleToggleFavorite = () => {
    if (game) {
      if (isInFavorites) {
        removeFromFavorites(gameId);
        setSnackbarMessage('Removido dos favoritos');
      } else {
        addToFavorites(game);
        setSnackbarMessage('Adicionado aos favoritos!');
      }
      setSnackbarVisible(true);
    }
  };

  const handleBuyNow = () => {
    if (game) {
      addToCart(game);
      setSnackbarMessage('Jogo adicionado ao carrinho!');
      setSnackbarVisible(true);
      // Navegar para o carrinho (quando criarmos a tela)
      // navigation.navigate('Cart');
    }
  };

  const handleShare = async () => {
    try {
      const shareUrl = `https://store.playstation.com/pt-br/product/${gameId}`;
      await Linking.openURL(`https://twitter.com/intent/tweet?text=Confira ${game?.title} na PlayStation Store!&url=${shareUrl}`);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar o jogo');
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getImageSource = () => {
    if (imageError || !game?.images?.[0]) {
      return { uri: 'https://via.placeholder.com/300x400/003087/FFFFFF?text=Imagem+Indispon%C3%ADvel' };
    }
    return { uri: game.images[0] };
  };

  const headerRightActions = (
    <>
      <Appbar.Action 
        icon={isInFavorites ? "heart" : "heart-outline"} 
        color="white"
        onPress={handleToggleFavorite}
      />
      <Appbar.Action 
        icon="share-variant" 
        color="white"
        onPress={handleShare}
      />
    </>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header 
          title="Detalhes" 
          showBackButton={true} 
          onBackPress={() => navigation.goBack()}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Carregando jogo...</Text>
        </View>
      </View>
    );
  }

  if (!game) {
    return (
      <View style={styles.container}>
        <Header 
          title="Detalhes" 
          showBackButton={true} 
          onBackPress={() => navigation.goBack()}
        />
        <View style={styles.errorContainer}>
          <Text variant="headlineMedium" style={styles.errorText}>
            Jogo não encontrado
          </Text>
          <Button 
            mode="contained" 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            Voltar
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Detalhes do Jogo"
        showBackButton={true} 
        onBackPress={() => navigation.goBack()}
        rightActions={headerRightActions}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Imagem principal */}
        <Image 
          source={getImageSource()}
          style={styles.mainImage}
          resizeMode="cover"
          onError={handleImageError}
        />

        <View style={styles.content}>
          <Text variant="headlineSmall" style={styles.title}>
            {game.title}
          </Text>
          
          <Text variant="bodyMedium" style={styles.developer}>
            {game.developer} • {game.publisher}
          </Text>

          <View style={styles.ratingContainer}>
            <Rating rating={game.rating} size={20} showValue />
            <Text variant="bodyMedium" style={styles.ratingCount}>
              ({game.ratingCount} avaliações)
            </Text>
          </View>

          {/* Preço */}
          <View style={styles.priceContainer}>
            {game.originalPrice && game.originalPrice > game.price ? (
              <>
                <Text variant="bodyLarge" style={styles.originalPrice}>
                  {formatPrice(game.originalPrice)}
                </Text>
                <View style={styles.discountContainer}>
                  <Text variant="headlineMedium" style={[styles.price, { color: theme.colors.primary }]}>
                    {formatPrice(game.price)}
                  </Text>
                  <Chip mode="outlined" style={styles.discountChip}>
                    -{Math.round((1 - game.price / game.originalPrice) * 100)}%
                  </Chip>
                </View>
              </>
            ) : (
              <Text variant="headlineMedium" style={[styles.price, { color: theme.colors.primary }]}>
                {formatPrice(game.price)}
              </Text>
            )}
          </View>

          {/* Botões de ação */}
          <View style={styles.buttonsContainer}>
            <Button 
              mode="contained" 
              style={[styles.actionButton, styles.cartButton]}
              icon={isInCart ? "check" : "cart"}
              onPress={handleAddToCart}
              contentStyle={styles.buttonContent}
            >
              {isInCart ? 'No Carrinho' : 'Adicionar ao Carrinho'}
            </Button>
            
            <Button 
              mode="outlined" 
              style={[styles.actionButton, styles.buyButton]}
              icon="credit-card"
              onPress={handleBuyNow}
              contentStyle={styles.buttonContent}
            >
              Comprar Agora
            </Button>
          </View>

          {/* Descrição */}
          <Card style={styles.section}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Descrição
              </Text>
              <Text variant="bodyMedium" style={styles.description}>
                {game.longDescription || game.description || 'Descrição não disponível.'}
              </Text>
            </Card.Content>
          </Card>

          {/* Informações do jogo */}
          <Card style={styles.section}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Informações
              </Text>
              <View style={styles.infoRow}>
                <Text variant="bodyMedium" style={styles.infoLabel}>Tamanho:</Text>
                <Text variant="bodyMedium">{game.size || 'Não informado'}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text variant="bodyMedium" style={styles.infoLabel}>Classificação:</Text>
                <Text variant="bodyMedium">{game.ageRating || 'L'}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text variant="bodyMedium" style={styles.infoLabel}>Lançamento:</Text>
                <Text variant="bodyMedium">
                  {game.releaseDate ? new Date(game.releaseDate).toLocaleDateString('pt-BR') : 'Não informado'}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text variant="bodyMedium" style={styles.infoLabel}>Plataformas:</Text>
                <Text variant="bodyMedium">{game.platforms?.join(', ') || 'PS5'}</Text>
              </View>
            </Card.Content>
          </Card>

          {/* Categorias */}
          {game.categories && game.categories.length > 0 && (
            <Card style={styles.section}>
              <Card.Content>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Categorias
                </Text>
                <View style={styles.chipsContainer}>
                  {game.categories.map((category: string, index: number) => (
                    <Chip key={index} mode="outlined" style={styles.chip}>
                      {category}
                    </Chip>
                  ))}
                </View>
              </Card.Content>
            </Card>
          )}

          {/* Recursos */}
          {game.features && game.features.length > 0 && (
            <Card style={styles.section}>
              <Card.Content>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Recursos
                </Text>
                {game.features.map((feature: string, index: number) => (
                  <Text key={index} variant="bodyMedium" style={styles.feature}>
                    • {feature}
                  </Text>
                ))}
              </Card.Content>
            </Card>
          )}

          {/* Screenshots */}
          {game.screenshots && game.screenshots.length > 0 && (
            <Card style={styles.section}>
              <Card.Content>
                <Text variant="titleMedium" style={styles.sectionTitle}>
                  Screenshots
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.screenshotsContainer}>
                    {game.screenshots.map((screenshot: string, index: number) => (
                      <Image 
                        key={index}
                        source={{ uri: screenshot }} 
                        style={styles.screenshot}
                        resizeMode="cover"
                        onError={() => console.log(`Erro ao carregar screenshot ${index}`)}
                      />
                    ))}
                  </View>
                </ScrollView>
              </Card.Content>
            </Card>
          )}
        </View>
      </ScrollView>

      {/* Snackbar para feedback */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: theme.colors.primary }}
      >
        {snackbarMessage}
      </Snackbar>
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
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  backButton: {
    marginTop: 16,
  },
  scrollView: {
    flex: 1,
  },
  mainImage: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  developer: {
    color: '#666',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingCount: {
    marginLeft: 8,
    color: '#666',
  },
  priceContainer: {
    marginBottom: 20,
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#666',
    marginBottom: 4,
  },
  discountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontWeight: 'bold',
    marginRight: 12,
  },
  discountChip: {
    height: 28,
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  cartButton: {
    flex: 2,
  },
  buyButton: {
    flex: 1,
  },
  buttonContent: {
    height: 48,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: 'bold',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  feature: {
    marginBottom: 4,
    lineHeight: 20,
  },
  screenshotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  screenshot: {
    width: 200,
    height: 120,
    borderRadius: 8,
  },
});

export default DetailsScreen;