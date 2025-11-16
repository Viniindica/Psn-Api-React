import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

interface RatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

const Rating: React.FC<RatingProps> = ({ rating, size = 16, showValue = false }) => {
  const theme = useTheme();
  
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push('⭐');
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push('⭐');
      } else {
        stars.push('⭐');
      }
    }

    return stars.map((star, index) => (
      <Text key={index} style={[styles.star, { fontSize: size }]}>
        {star}
      </Text>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {renderStars()}
      </View>
      {showValue && (
        <Text variant="bodySmall" style={styles.ratingText}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 4,
  },
  star: {
    marginRight: 2,
  },
  ratingText: {
    fontWeight: 'bold',
  },
});

export default Rating;