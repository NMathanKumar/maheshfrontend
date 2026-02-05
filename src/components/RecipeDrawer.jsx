import React, { useState } from 'react';
import RatingStars from './RatingStars';
import './RecipeDrawer.css';

const RecipeDrawer = ({ recipe, onClose }) => {
  const [isTimeExpanded, setIsTimeExpanded] = useState(false);

  if (!recipe) return null;

  const nutrients = recipe.nutrients || {};

  const nutritionData = [
    { label: 'Calories', value: nutrients.calories },
    { label: 'Carbohydrate', value: nutrients.carbohydrate },
    { label: 'Cholesterol', value: nutrients.cholesterol },
    { label: 'Fiber', value: nutrients.fiber },
    { label: 'Protein', value: nutrients.protein },
    { label: 'Saturated Fat', value: nutrients.saturated_fat },
    { label: 'Sodium', value: nutrients.sodium },
    { label: 'Sugar', value: nutrients.sugar },
    { label: 'Fat', value: nutrients.fat }
  ];

  return (
    <>
      <div className="drawer-overlay" onClick={onClose}></div>
      <div className="recipe-drawer">
        <div className="drawer-header">
          <div className="drawer-title-section">
            <h2>{recipe.title}</h2>
            <span className="cuisine-badge">{recipe.cuisine}</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="drawer-content">
          {/* Rating */}
          <div className="drawer-section">
            <RatingStars rating={recipe.rating} />
          </div>

          {/* Description */}
          <div className="drawer-section">
            <h3>Description</h3>
            <p className="description-text">{recipe.description}</p>
          </div>

          {/* Serves */}
          <div className="drawer-section">
            <h3>Servings</h3>
            <p>{recipe.serves}</p>
          </div>

          {/* Time Section - Expandable */}
          <div className="drawer-section">
            <div 
              className="expandable-header"
              onClick={() => setIsTimeExpanded(!isTimeExpanded)}
            >
              <h3>Total Time: {recipe.total_time} mins</h3>
              <span className={`expand-icon ${isTimeExpanded ? 'expanded' : ''}`}>
                ▼
              </span>
            </div>
            
            {isTimeExpanded && (
              <div className="time-details">
                <div className="time-item">
                  <span className="time-label">Prep Time:</span>
                  <span className="time-value">{recipe.prep_time} mins</span>
                </div>
                <div className="time-item">
                  <span className="time-label">Cook Time:</span>
                  <span className="time-value">{recipe.cook_time} mins</span>
                </div>
              </div>
            )}
          </div>

          {/* Nutrition Information */}
          <div className="drawer-section">
            <h3>Nutrition Information</h3>
            <table className="nutrition-table">
              <tbody>
                {nutritionData.map((item) => (
                  <tr key={item.label}>
                    <td className="nutrient-label">{item.label}</td>
                    <td className="nutrient-value">
                      {item.value !== null && item.value !== undefined ? item.value : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecipeDrawer;
