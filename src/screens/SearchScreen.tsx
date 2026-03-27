import { Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

//get Dish api
import { getDishById } from '../service/api';
import DishCard from '../components/DishView/DishView';

type Props = {
  route: any; // we’ll improve this later with types
};
const SearchScreen = ({ route }: Props) => {
  const { id } = route.params;
  const [dish, setDish] = useState(null);
  useEffect(() => {
    const fetchDish = async () => {
      try {
        const data = await getDishById(id);
        setDish(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchDish();
  }, [id]);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <DishCard dish={dish?.meals?.[0]} />
    </SafeAreaView>
  );
};

export default SearchScreen;
