import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type Props = {
  dish: any;
};

const DishCard = ({ dish }: Props) => {
  if (!dish) return null;
  const ingredients = [
    dish.strIngredient1,
    dish.strIngredient2,
    dish.strIngredient3,
  ];
  return (
    <View style={styles.card}>
      {/* Big Image */}
      <Image source={{ uri: dish.strMealThumb }} style={styles.image} />

      {/* Overlay Content */}
      <View style={styles.overlay}>
        <Text style={styles.title}>{dish.strMeal}</Text>

        <Text style={styles.meta}>
          {dish.strCategory} • {dish.strArea}
        </Text>

        <View style={styles.ingredients}>
          {ingredients.map(item => (
            <Text key={item} style={styles.ingredient}>
              • {item}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
};

export default DishCard;

const styles = StyleSheet.create({
  card: {
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',

    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  image: {
    width: '100%',
    height: 300, // bigger image
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)', // nice dark overlay
  },

  title: {
    fontSize: 22, // bigger text
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },

  meta: {
    fontSize: 14,
    color: '#ddd',
    marginBottom: 10,
  },

  ingredients: {
    marginTop: 4,
  },

  ingredient: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
});
