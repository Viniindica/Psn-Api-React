import { StackScreenProps } from '@react-navigation/stack';

export interface Game {
  id: string;
  title: string;
  developer: string;
  publisher: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  ratingCount: number;
  description: string;
  longDescription: string;
  images: string[];
  categories: string[];
  size: string;
  ageRating: string;
  releaseDate: string;
  platforms: string[];
  features: string[];
  screenshots: string[];
  trailer?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

export type RootStackParamList = {
  Home: undefined;
  Details: { gameId: string };
  Cart: undefined;
  Search: undefined;
};