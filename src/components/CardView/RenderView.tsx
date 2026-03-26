import { View, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';

//components
import CardView from './CardView';
import SearchHeader from '../SearchHeader/SearchHeader';
//API service
import { getMeals } from '../../service/api';

type Props = {};

//model
type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};
const RenderView = (props: Props) => {
  //useState to hold response
  const [meals, setMeals] = useState<Meal[]>([]);

  //call API to show data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMeals();
        setMeals(res.meals); // IMPORTANT
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);
  return (
    <View>
      <FlatList
        ListHeaderComponent={<SearchHeader />}
        data={meals}
        keyExtractor={item => item.idMeal.toString()}
        renderItem={({ item }) => (
          <CardView image={item.strMealThumb} name={item.strMeal} />
        )}
      />
    </View>
  );
};

export default RenderView;
