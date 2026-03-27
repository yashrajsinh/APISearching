import { View, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';

//components
import CardView from './CardView';
import SearchHeader from '../SearchHeader/SearchHeader';
//API service
import { getMeals } from '../../service/api';

{
  /* === 
 Show flatlist and uses Cardview component
  === */
}

//model
type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

//hook
import { useNavigation } from '@react-navigation/native';
const RenderView = () => {
  //useState to hold response
  const [meals, setMeals] = useState<Meal[]>([]);
  const [searchID, setSearchID] = useState('');

  //nav hook
  const navigation = useNavigation();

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
        ListHeaderComponent={
          <SearchHeader
            value={searchID}
            onChangeText={setSearchID}
            onSearchPress={() =>
              navigation.navigate('Search', { id: searchID })
            }
          />
        }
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
