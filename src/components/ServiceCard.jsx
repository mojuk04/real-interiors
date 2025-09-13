import React from "react";
import image from "../../public/images/realmaax.jpg";
import "../css/service-card.css";

const ServiceCard = () => {
  return (
    <div className="service-card">
      <img src={image} alt="" style={{ width: "100%" }} />
      <h4>Home Renovations</h4>
      <p>Location</p>
      <button>See more</button>
    </div>
  );
};

export default ServiceCard;
