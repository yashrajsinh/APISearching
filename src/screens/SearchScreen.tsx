import { Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

//get Dish api
import { getDishById } from '../service/api';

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
      <Text>SearchScreen</Text>
      <Text>{JSON.stringify(dish)}</Text>
    </SafeAreaView>
  );
};

export default SearchScreen;
