import React from "react";
import { Link } from "react-router-dom";
import "../css/about.css";
import image from "../../public/images/realmaax.jpg";

function Home() {
  return (
    <section className="about-us">
      <article className="about-intro">
        <h2>About us</h2>
      </article>
      <article className="history">
        <div>
          <h2>History</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem
            nostrum autem molestiae, error nisi saepe laboriosam aliquam in
            doloremque consectetur deserunt blanditiis eos inventore ullam est
            rerum ut cumque dolor.
          </p>
          <br />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus quos, corrupti inventore illo quo quod ea obcaecati
            ab quas asperiores, tempora aut magnam eum tempore eligendi modi
            nihil? Accusantium, expedita dignissimos ad aspernatur, vero ex
            excepturi dolorem veniam inventore possimus debitis, voluptatibus
            provident quasi velit neque. Facere repudiandae alias ad delectus
            repellat pariatur consequatur nisi harum, aliquam, libero voluptatum
            impedit. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Cupiditate repellendus quis ducimus et minus aspernatur dolore!
            Eveniet molestiae placeat ad.
          </p>
        </div>
        <div className="abt-img">
          <img src={image} alt="" />
        </div>
      </article>

      <article className="history">
        <div>
          <h2>Committed to giving back</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem
            nostrum autem molestiae, error nisi saepe laboriosam aliquam in
            doloremque consectetur deserunt blanditiis eos inventore ullam est
            rerum ut cumque dolor.
          </p>
          <br />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus quos, corrupti inventore illo quo quod ea obcaecati
            ab quas asperiores, tempora aut magnam eum tempore eligendi modi
            nihil? Accusantium, expedita dignissimos ad aspernatur, vero ex
            excepturi dolorem veniam inventore possimus debitis, voluptatibus
            provident quasi velit neque. Facere repudiandae alias ad delectus
            repellat pariatur consequatur nisi harum, aliquam, libero voluptatum
            impedit. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Cupiditate repellendus quis ducimus et minus aspernatur dolore!
            Eveniet molestiae placeat ad.
          </p>
        </div>
        <div className="abt-img">
          <img src={image} alt="" />
        </div>
      </article>
      <article className="mgt-ctn">
        <h2>Our Management</h2>
        <div className="management">
          <div className="management-card">
            <img src={image} alt="" />
            <h3>Lorem IPSUM</h3>
            <p>Founder</p>
          </div>
          <div className="management-card">
            <img src={image} alt="" />
            <h3>Lorem IPSUM</h3>
            <p>Founder</p>
          </div>
          <div className="management-card">
            <img src={image} alt="" />
            <h3>Lorem IPSUM</h3>
            <p>Founder</p>
          </div>
          <div className="management-card">
            <img src={image} alt="" />
            <h3>Lorem IPSUM</h3>
            <p>Founder</p>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Home;
