import React from 'react';
import RecipeRow from './RecipeRow';
import './RecipeTable.css';

const RecipeTable = ({ recipes, onRowClick, loading }) => {
  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading recipes...</p>
        </div>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <span className="empty-icon">😕</span>
          <p>No recipes match your search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="recipe-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Cuisine</th>
            <th>Rating</th>
            <th>Total Time</th>
            <th>Serves</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((recipe) => (
            <RecipeRow 
              key={recipe.id} 
              recipe={recipe} 
              onClick={onRowClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecipeTable;
