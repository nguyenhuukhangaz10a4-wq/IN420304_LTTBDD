import { FlatList, StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import CafeCard from '../components/CafeCard';
import { useFavorites } from '../context/FavoritesContext';
import { CAFES } from '../data/cafes';
import { colors, space } from '../theme';
import type { RootTabParamList } from '../types';

type FavoritesProps = BottomTabScreenProps<RootTabParamList, 'Favorites'>;

export default function FavoritesScreen({ navigation }: FavoritesProps) {
  const { ids, isFavorite, toggle } = useFavorites();
  const likedCafes = CAFES.filter((cafe) => ids.includes(cafe.id));

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.list}
      data={likedCafes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CafeCard
          cafe={item}
          liked={isFavorite(item.id)}
          onToggleLike={() => toggle(item.id)}
          onPress={() =>
            navigation.navigate('HomeTab', {
              screen: 'Detail',
              params: { cafe: item },
            })
          }
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>
          Chưa có quán yêu thích nào. Hãy bấm ♥ ở màn hình Khám phá nhé!
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: space.md,
    gap: space.md,
  },
  empty: {
    textAlign: 'center',
    color: colors.mute,
    marginTop: 40,
    fontSize: 16,
    lineHeight: 24,
  },
});
