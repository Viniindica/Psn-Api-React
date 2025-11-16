import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Text, useTheme, Searchbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightActions?: React.ReactNode;
  subtitle?: string;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBackButton = false, 
  onBackPress,
  rightActions,
  subtitle,
  showSearch = false,
  onSearch
}) => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchBar, setShowSearchBar] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch?.(query);
  };

  const handleSearchToggle = () => {
    setShowSearchBar(!showSearchBar);
    if (showSearchBar) {
      setSearchQuery('');
      onSearch?.('');
    }
  };

  return (
    <Appbar.Header style={[styles.header, { backgroundColor: theme.colors.primary }]}>
      {showBackButton ? (
        <Appbar.BackAction onPress={onBackPress} color="white" />
      ) : (
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>PS</Text>
        </View>
      )}
      
      {showSearchBar ? (
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Buscar jogos..."
            onChangeText={handleSearch}
            value={searchQuery}
            style={styles.searchbar}
            inputStyle={styles.searchInput}
            iconColor={theme.colors.primary}
          />
        </View>
      ) : (
        <View style={styles.titleContainer}>
          <Text style={styles.title} variant="titleLarge">
            {title}
          </Text>
          {subtitle && (
            <Text style={styles.subtitle} variant="bodySmall">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      
      <View style={styles.rightActions}>
        {showSearch && (
          <Appbar.Action 
            icon={showSearchBar ? "close" : "magnify"} 
            color="white" 
            onPress={handleSearchToggle}
          />
        )}
        <Appbar.Action 
          icon="cart-outline" 
          color="white" 
          onPress={() => navigation.navigate('Cart' as never)}
        />
        {rightActions}
      </View>
    </Appbar.Header>
  );
};

const styles = StyleSheet.create({
  header: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  logo: {
    color: '#003087',
    fontWeight: 'bold',
    fontSize: 16,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  searchbar: {
    backgroundColor: 'white',
    elevation: 2,
  },
  searchInput: {
    fontSize: 14,
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'white',
    opacity: 0.9,
  },
  rightActions: {
    flexDirection: 'row',
  },
});

export default Header;