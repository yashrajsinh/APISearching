import axios from 'axios';

const BASE_URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?a=american';

const SEARCH_URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php';

//GET DATA
export const getMeals = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    console.log('Error:', error);
    throw error;
  }
};
//search query
export const getDishById = async id => {
  try {
    const response = await axios.get(SEARCH_URL, {
      params: {
        i: id,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
