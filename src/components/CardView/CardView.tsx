import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';

//Type of Props
type Props = {
  name: string;
  image: string;
};

const CardView = ({ name, image }: Props) => {
  return (
    <View style={styles.card}>
      {/* Image */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* Overlay */}
      <View style={styles.overlay} />

      {/* Text */}
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
      </View>
    </View>
  );
};

export default CardView;

const styles = StyleSheet.create({
  card: {
    height: 200,
    borderRadius: 15,
    margin: 10,
    backgroundColor: '#111',

    //subtle premium border
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.08)',

    // 👇 iOS shadow (softer, more natural)
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 16,

    // 👇 Android shadow
    elevation: 8,
  },

  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0, // THIS makes it full width
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(0,0,0,0.45)', // optional but looks premium
  },

  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
