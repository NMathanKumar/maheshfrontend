import React, { useState } from 'react';
import './Filters.css';

const Filters = ({ onFilterChange, onReset }) => {
  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    rating_gte: '',
    rating_lte: '',
    total_time_lte: ''
  });

  const handleInputChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const emptyFilters = {
      title: '',
      cuisine: '',
      rating_gte: '',
      rating_lte: '',
      total_time_lte: ''
    };
    setFilters(emptyFilters);
    onReset();
  };

  const hasActiveFilters = Object.values(filters).some(val => val !== '');

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h3>Filter Recipes</h3>
        {hasActiveFilters && (
          <button className="reset-btn" onClick={handleReset}>
            Reset Filters
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="title-filter">Title</label>
          <input
            id="title-filter"
            type="text"
            placeholder="Search by title..."
            value={filters.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="cuisine-filter">Cuisine</label>
          <input
            id="cuisine-filter"
            type="text"
            placeholder="e.g., Southern, Italian..."
            value={filters.cuisine}
            onChange={(e) => handleInputChange('cuisine', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rating-min-filter">Min Rating</label>
          <input
            id="rating-min-filter"
            type="number"
            placeholder="0-5"
            min="0"
            max="5"
            step="0.1"
            value={filters.rating_gte}
            onChange={(e) => handleInputChange('rating_gte', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rating-max-filter">Max Rating</label>
          <input
            id="rating-max-filter"
            type="number"
            placeholder="0-5"
            min="0"
            max="5"
            step="0.1"
            value={filters.rating_lte}
            onChange={(e) => handleInputChange('rating_lte', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="time-filter">Max Total Time (mins)</label>
          <input
            id="time-filter"
            type="number"
            placeholder="e.g., 120"
            min="0"
            value={filters.total_time_lte}
            onChange={(e) => handleInputChange('total_time_lte', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Filters;
