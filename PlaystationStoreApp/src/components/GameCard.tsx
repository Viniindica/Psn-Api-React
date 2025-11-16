import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Card, Text, Button, useTheme } from 'react-native-paper';
import { Game } from './../../index';

interface GameCardProps {
  game: Game;
  onPress: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onPress }) => {
  const theme = useTheme();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const formatPrice = (price: number) => {
    if (!price || price === 0) {
      return 'Grátis';
    }
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  // Gerar placeholder colorido baseado no ID do jogo
  const getPlaceholderImage = () => {
    const colors = [
      '#003087', // Azul PlayStation
      '#0070CC', // Azul claro
      '#FF0000', // Vermelho
      '#00A000', // Verde
      '#800080', // Roxo
      '#FF6B00', // Laranja
      '#009688', // Teal
      '#795548'  // Marrom
    ];
    const colorIndex = game.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    const color = colors[colorIndex].replace('#', '');
    return `https://via.placeholder.com/300x400/${color}/FFFFFF?text=${encodeURIComponent(game.title)}`;
  };

  const getImageSource = () => {
    if (imageError || !game.images?.[0]) {
      return { uri: getPlaceholderImage() };
    }
    return { uri: game.images[0] };
  };

  // Calcular desconto se houver preço original
  const discount = game.originalPrice && game.originalPrice > game.price 
    ? Math.round((1 - game.price / game.originalPrice) * 100)
    : null;

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  return (
    <Card 
      style={styles.card} 
      onPress={() => onPress(game)}
      mode="elevated"
    >
      <View style={styles.imageContainer}>
        <Image 
          source={getImageSource()}
          style={styles.image}
          resizeMode="cover"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
        
        {/* Loading indicator */}
        {imageLoading && (
          <View style={styles.loadingOverlay}>
            <Text style={styles.loadingText}>Carregando...</Text>
          </View>
        )}
        
        {discount && discount > 0 && (
          <View style={[styles.discountBadge, { backgroundColor: theme.colors.error }]}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        )}
        
        {/* Indicador de jogo gratuito */}
        {game.price === 0 && (
          <View style={[styles.freeBadge, { backgroundColor: theme.colors.secondary }]}>
            <Text style={styles.freeText}>GRÁTIS</Text>
          </View>
        )}
      </View>
      
      <Card.Content style={styles.content}>
        <Text variant="titleMedium" numberOfLines={2} style={styles.title}>
          {game.title}
        </Text>
        
        <Text variant="bodyMedium" style={styles.developer} numberOfLines={1}>
          {game.developer}
        </Text>
        
        <View style={styles.ratingContainer}>
          <Text variant="bodySmall" style={styles.rating}>
            ⭐ {game.rating > 0 ? game.rating.toFixed(1) : 'N/A'}
          </Text>
          <Text variant="bodySmall" style={styles.ratingCount}>
            ({game.ratingCount > 0 ? game.ratingCount.toLocaleString() : 0})
          </Text>
        </View>
        
        <View style={styles.platformContainer}>
          {game.platforms?.map((platform, index) => (
            <View key={index} style={styles.platformBadge}>
              <Text style={styles.platformText}>{platform}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.priceContainer}>
          {game.originalPrice && game.originalPrice > game.price ? (
            <>
              <Text variant="bodySmall" style={styles.originalPrice}>
                {formatPrice(game.originalPrice)}
              </Text>
              <Text variant="titleSmall" style={[styles.price, { color: theme.colors.primary }]}>
                {formatPrice(game.price)}
              </Text>
            </>
          ) : (
            <Text variant="titleSmall" style={[styles.price, { color: theme.colors.primary }]}>
              {formatPrice(game.price)}
            </Text>
          )}
        </View>
      </Card.Content>
      
      <Card.Actions>
        <Button 
          mode="contained" 
          onPress={() => onPress(game)}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Ver Detalhes
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 16,
    marginBottom: 8,
    flex: 1,
    maxWidth: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 50,
    alignItems: 'center',
  },
  discountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  freeBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  freeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontSize: 16,
    lineHeight: 20,
  },
  developer: {
    color: '#666',
    marginBottom: 8,
    fontSize: 14,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontWeight: 'bold',
    marginRight: 4,
    fontSize: 14,
  },
  ratingCount: {
    color: '#666',
    fontSize: 12,
  },
  platformContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    gap: 4,
  },
  platformBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  platformText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#333',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#666',
    marginRight: 8,
    fontSize: 14,
  },
  price: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  buttonContent: {
    height: 36,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default GameCard;