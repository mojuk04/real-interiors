import React from "react";
import "../css/services.css";
import image from "../../public/images/realmaax.jpg";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  return (
    <section className="services">
      <article className="section-intro">
        <h2>Our services</h2>
      </article>
      <article className="our-services">
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
        <ServiceCard />
      </article>
    </section>
  );
};

export default Services;
