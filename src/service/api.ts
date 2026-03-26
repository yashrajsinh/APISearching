import axios from 'axios';

const BASE_URL =
  'https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian';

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
