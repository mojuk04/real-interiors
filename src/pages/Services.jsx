import React from "react";
import "../css/services.css";
import image from "../../public/images/realmaax.jpg";

const Services = () => {
  return (
    <section className="services">
      <article className="section-intro">
        <h2>Our services</h2>
      </article>
      <article className="our-services">
        <div>
          <img src={image} alt="" style={{ width: "100%" }} />
          <h4>Home Renovations</h4>
          <p>Location</p>
          <button>See more</button>
        </div>
        <div>
          <img src={image} alt="" style={{ width: "100%" }} />
          <h4>Home Renovations</h4>
          <p>Location</p>
          <button>See more</button>
        </div>
        <div>
          <img src={image} alt="" style={{ width: "100%" }} />
          <h4>Home Renovations</h4>
          <p>Location</p>
          <button>See more</button>
        </div>
        <div>
          <img src={image} alt="" style={{ width: "100%" }} />
          <h4>Home Renovations</h4>
          <p>Location</p>
          <button>See more</button>
        </div>
        <div>
          <img src={image} alt="" style={{ width: "100%" }} />
          <h4>Home Renovations</h4>
          <p>Location</p>
          <button>See more</button>
        </div>
      </article>
    </section>
  );
};

export default Services;
