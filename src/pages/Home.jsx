import React, { useState, useEffect, useCallback } from 'react';
import { recipeApi } from '../services/recipeApi';
import RecipeTable from '../components/RecipeTable';
import RecipeDrawer from '../components/RecipeDrawer';
import Pagination from '../components/Pagination';
import Filters from '../components/Filters';
import './Home.css';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  
  // Filter state
  const [filters, setFilters] = useState({});
  const [isFiltering, setIsFiltering] = useState(false);

  // Fetch recipes with pagination
  const fetchRecipes = useCallback(async (page, pageLimit) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await recipeApi.getRecipes(page, pageLimit);
      setRecipes(data.data || []);
      setTotalPages(data.total_pages || 1);
      setTotalItems(data.total_items || 0);
    } catch (err) {
      setError('Failed to fetch recipes. Please make sure the backend is running.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Search recipes with filters
  const searchRecipes = useCallback(async (filterParams) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await recipeApi.searchRecipes(filterParams);
      setRecipes(data || []);
      setTotalPages(1); // Search doesn't return pagination
      setTotalItems(data.length || 0);
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchRecipes(currentPage, limit);
  }, [currentPage, limit, fetchRecipes]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    const hasActiveFilters = Object.values(newFilters).some(val => val !== '');
    
    if (hasActiveFilters) {
      setIsFiltering(true);
      setCurrentPage(1);
      
      // Clean up filters - only send non-empty values
      const cleanFilters = {};
      Object.keys(newFilters).forEach(key => {
        if (newFilters[key] !== '') {
          cleanFilters[key] = newFilters[key];
        }
      });
      
      setFilters(cleanFilters);
      searchRecipes(cleanFilters);
    } else {
      setIsFiltering(false);
      setFilters({});
      fetchRecipes(currentPage, limit);
    }
  };

  // Handle filter reset
  const handleFilterReset = () => {
    setIsFiltering(false);
    setFilters({});
    setCurrentPage(1);
    fetchRecipes(1, limit);
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle limit change
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
  };

  // Handle row click
  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  // Handle drawer close
  const handleDrawerClose = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="home-page">
      <header className="page-header">
        <h1>🍽️ Recipe Management System</h1>
        <p>Discover and explore delicious recipes</p>
      </header>

      <div className="page-content">
        <Filters 
          onFilterChange={handleFilterChange}
          onReset={handleFilterReset}
        />

        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        <RecipeTable 
          recipes={recipes}
          onRowClick={handleRowClick}
          loading={loading}
        />

        {!loading && recipes.length > 0 && !isFiltering && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            limit={limit}
            totalItems={totalItems}
            onPageChange={handlePageChange}
            onLimitChange={handleLimitChange}
          />
        )}

        {!loading && recipes.length > 0 && isFiltering && (
          <div className="filter-results-info">
            Found {totalItems} recipe{totalItems !== 1 ? 's' : ''} matching your filters
          </div>
        )}
      </div>

      {selectedRecipe && (
        <RecipeDrawer 
          recipe={selectedRecipe}
          onClose={handleDrawerClose}
        />
      )}
    </div>
  );
};

export default Home;
