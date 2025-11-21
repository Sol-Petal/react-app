import React from "react";
import "./CandyCard.css";

const CandyCard = ({ candy }) => {
  return (
    <div className="card">
      <img src={candy.canImage} alt="Candy"></img>
      <h3> {candy.brand} </h3>
      <p> {candy.descript.slice(0, 98) + "..."}</p>
    </div>
  );
};

export default CandyCard;
