import type { NavigatorScreenParams } from '@react-navigation/native';

export interface Cafe {
  id: string;
  name: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
}

export type RootStackParamList = {
  Home: undefined;
  Detail: { cafe: Cafe };
};

export type RootTabParamList = {
  HomeTab: NavigatorScreenParams<RootStackParamList>;
  Favorites: undefined;
  Profile: undefined;
};
