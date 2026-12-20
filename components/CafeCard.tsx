import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

// Now the whole card is pressable (opens the detail screen)
export default function CafeCard({ cafe, liked, onToggleLike, onPress, style }: CafeCardProps) {
  return (
    <Pressable onPress={onPress} style={[styles.card, style]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.address}>{cafe.address}</Text>
        <Text style={styles.rating}>★ {cafe.rating.toFixed(1)}</Text>
      </View>
      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          onToggleLike();
        }}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={liked ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
      >
        <Text style={[styles.heart, !liked && styles.heartOff]}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: '#e8f1ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.brand,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  address: {
    fontSize: 13,
    color: colors.mute,
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.star,
    marginTop: 2,
  },
  heart: {
    fontSize: 24,
    color: colors.heart,
  },
  heartOff: {
    color: colors.mute,
  },
});
