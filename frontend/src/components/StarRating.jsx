// frontend/src/components/StarRating.jsx
import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ rating = 0, onRate, readOnly = false, size = 24 }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  useEffect(() => {
    setCurrentRating(rating);
  }, [rating]);

  const handleClick = (value) => {
    if (!readOnly && onRate) {
      onRate(value);
      setCurrentRating(value);
    }
  };

  const handleMouseEnter = (value) => {
    if (!readOnly) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => {
        const ratingValue = hoverRating || currentRating;
        return (
          <span
            key={star}
            onClick={() => handleClick(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            onMouseLeave={handleMouseLeave}
            className={`cursor-pointer ${
              star <= ratingValue ? "text-yellow-400" : "text-gray-300"
            }`}
            style={{ fontSize: `${size}px` }}
          >
            <FaStar />
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;
