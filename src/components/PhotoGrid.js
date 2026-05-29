import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../styles/theme';

export default function PhotoGrid({ photos, onPressPhoto, emptyText }) {
  if (photos.length === 0) {
    return <Text style={styles.empty}>{emptyText}</Text>;
  }

  return (
    <View style={styles.grid}>
      {photos.map((photo) => (
        <TouchableOpacity key={photo.id} style={styles.tile} onPress={() => onPressPhoto(photo)}>
          <Image source={{ uri: photo.uri }} style={styles.image} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  tile: {
    width: '31%',
    aspectRatio: 1,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.panelLight
  },
  image: {
    width: '100%',
    height: '100%'
  },
  empty: {
    color: colors.muted,
    lineHeight: 22
  }
});
