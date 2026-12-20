import { StyleSheet, Text, View } from 'react-native';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';

export default function ProfileScreen() {
  const { ids } = useFavorites();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.avatar}>☕</Text>
        <Text style={styles.name}>Người dùng Cà phê gần tôi</Text>
        <Text style={styles.meta}>Đã lưu {ids.length} quán yêu thích</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    alignItems: 'center',
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    fontSize: 48,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
  },
  meta: {
    fontSize: 14,
    color: colors.mute,
  },
});
