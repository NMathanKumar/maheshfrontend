import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/recipes';

export const recipeApi = {
  // Get paginated recipes
  getRecipes: async (page = 1, limit = 15) => {
    try {
      const response = await axios.get(API_BASE_URL, {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recipes:', error);
      throw error;
    }
  },

  // Search recipes with filters
  searchRecipes: async (filters) => {
    try {
      const params = {};
      
      if (filters.title) params.title = filters.title;
      if (filters.cuisine) params.cuisine = filters.cuisine;
      if (filters.rating_gte) params.rating_gte = filters.rating_gte;
      if (filters.rating_lte) params.rating_lte = filters.rating_lte;
      if (filters.total_time_lte) params.total_time_lte = filters.total_time_lte;

      const response = await axios.get(`${API_BASE_URL}/search`, { params });
      return response.data;
    } catch (error) {
      console.error('Error searching recipes:', error);
      throw error;
    }
  }
};
