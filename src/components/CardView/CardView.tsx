import { View, Text, Image, StyleSheet } from 'react-native';
import React, { useState } from 'react';

type Props = {
  name: string;
  image: string;
};

{
  /* === 
  Redners the main screen cardview accepts 
  1. name - dish name 
  2. image - dish image 
  === */
}
const CardView = ({ name, image }: Props) => {
  const [rating] = useState(() => (Math.random() * (5 - 4.2) + 4.2).toFixed(1));

  const [reviews] = useState(() => Math.floor(Math.random() * 1000 + 100));

  return (
    <View style={styles.shadowWrapper}>
      <View style={styles.card}>
        {/* Image */}
        <Image source={{ uri: image }} style={styles.image} />

        {/* Overlay */}
        <View style={styles.overlay} />

        {/* Bottom fade */}
        <View style={styles.bottomFade} />

        {/* Rating */}
        <View style={styles.topRight}>
          <Text style={styles.ratingBadge}>⭐ {rating}</Text>
        </View>

        {/* Content */}
        <View style={styles.textContainer}>
          <Text numberOfLines={1} style={styles.name}>
            {name}
          </Text>

          <Text style={styles.subText}>{reviews} reviews</Text>
        </View>
      </View>
    </View>
  );
};

export default CardView;
const styles = StyleSheet.create({
  shadowWrapper: {
    marginHorizontal: 12,
    marginVertical: 10,

    // shadow (iOS)
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },

    // shadow (Android)
    elevation: 6,
  },

  card: {
    height: 200,
    borderRadius: 18,
    backgroundColor: '#111',
    overflow: 'hidden',

    // subtle border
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
    backgroundColor: 'rgba(0,0,0,0.35)', // darken image
  },

  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: 'rgba(0,0,0,0.6)', // fake gradient
  },

  topRight: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  ratingBadge: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '600',
  },

  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    paddingVertical: 12,
    paddingHorizontal: 14,
  },

  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.3,
  },

  subText: {
    color: '#bbb',
    fontSize: 12,
    marginTop: 2,
  },
});
