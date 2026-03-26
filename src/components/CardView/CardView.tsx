import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';

type Props = {
  name: string;
  image: string;
};

const CardView = ({ name, image }: Props) => {
  return (
    <View style={styles.shadowWrapper}>
      <View style={styles.card}>
        {/* Image */}
        <Image source={{ uri: image }} style={styles.image} />

        {/* Dark gradient feel */}
        <View style={styles.overlay} />

        {/* Content */}
        <View style={styles.textContainer}>
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default CardView;

const styles = StyleSheet.create({
  shadowWrapper: {
    marginHorizontal: 12,
    marginVertical: 8,

    // better shadow
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },

    elevation: 6,
  },

  card: {
    height: 200,
    borderRadius: 18,
    backgroundColor: '#111',
    overflow: 'hidden',

    // subtle border glow
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },

  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,

    // 👇 better than flat overlay (top lighter, bottom darker)
    backgroundColor: 'rgba(0,0,0,0.2)',
  },

  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    paddingVertical: 12,
    paddingHorizontal: 14,

    // smoother glass effect
    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600', // less harsh than 700
    letterSpacing: 0.3,
  },
});
