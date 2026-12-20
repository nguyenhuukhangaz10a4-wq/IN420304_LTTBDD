import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: DetailProps) {
  const { cafe } = route.params;
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(cafe.id);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.meta}>
          ★ {cafe.rating.toFixed(1)} · Mức giá {cafe.price}
        </Text>
        <Text style={styles.coords}>
          Toạ độ: {cafe.lat.toFixed(4)}, {cafe.lng.toFixed(4)}
        </Text>

        <View style={styles.tags}>
          {cafe.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={[styles.button, liked && styles.buttonActive]}
          onPress={() => toggle(cafe.id)}
        >
          <Text style={[styles.buttonText, liked && styles.buttonTextActive]}>
            {liked ? '♥ Đã yêu thích' : '♡ Lưu vào yêu thích'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.ink,
  },
  meta: {
    fontSize: 16,
    color: colors.ink,
  },
  coords: {
    fontSize: 14,
    color: colors.mute,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
    marginTop: space.xs,
  },
  tag: {
    backgroundColor: colors.bg,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 13,
    color: colors.ink,
  },
  button: {
    marginTop: space.md,
    paddingVertical: 12,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.brand,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: colors.brand,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.brand,
  },
  buttonTextActive: {
    color: '#fff',
  },
});
