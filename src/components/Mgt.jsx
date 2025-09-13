import React from "react";
import "../css/management.css";
import ceo from "../../public/images/ceo.jpg";

const Mgt = (props) => {
  return (
    <section className="management-card">
      <img src={ceo} alt="image" />
      <h3>{props.name}</h3>
      <p>{props.role}</p>
    </section>
  );
};

export default Mgt;
