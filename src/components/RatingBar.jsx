import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

function RatingBar({ rate }) {
  const stars = [];

  for (let i = 0; i < 10; i++) {
    stars.push(
      i < rate ? (
        <FaStar key={i} color="gold" />
      ) : (
        <FaRegStar key={i} color="gray" />
      )
    );
  }

  return <div className="d-flex gap-1">{stars}</div>;
}

export default RatingBar;
