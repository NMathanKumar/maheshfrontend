import React from 'react';
import RatingStars from './RatingStars';
import './RecipeRow.css';

const RecipeRow = ({ recipe, onClick }) => {
  return (
    <tr className="recipe-row" onClick={() => onClick(recipe)}>
      <td className="title-cell">
        <div className="title-content">{recipe.title}</div>
      </td>
      <td className="cuisine-cell">{recipe.cuisine}</td>
      <td className="rating-cell">
        <RatingStars rating={recipe.rating} />
      </td>
      <td className="time-cell">{recipe.total_time} mins</td>
      <td className="serves-cell">{recipe.serves}</td>
    </tr>
  );
};

export default RecipeRow;
