import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
}

export default function CafeCard({ cafe, liked, onToggleLike, onPress }: CafeCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Pressable
          onPress={onToggleLike}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={liked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
        >
          <Text style={[styles.heart, liked && styles.heartActive]}>
            {liked ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.meta}>
        ★ {cafe.rating.toFixed(1)} · {cafe.price}
      </Text>

      <View style={styles.tags}>
        {cafe.tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },
  heart: {
    fontSize: 22,
    color: colors.mute,
  },
  heartActive: {
    color: colors.heart,
  },
  meta: {
    fontSize: 14,
    color: colors.mute,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  tag: {
    backgroundColor: colors.bg,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    color: colors.ink,
  },
});
