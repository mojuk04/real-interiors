import React from "react";
import "../css/home.css";
import image from "../../public/images/realmaax.jpg";
const Home = () => {
  return (
    <section className="home-page">
      <div className="landing">
        <div className="landing-content">
          <h1 className="intro-header">Real Maax Properties</h1>
          <p className="intro-p">
            The Future of Estate and Property Management
          </p>
        </div>
      </div>
      <article className="details">
        <p>
          In a short period of time
          <br />
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat ea
          facilis cupiditate assumenda soluta expedita consequuntur dolore quis
          odio magni labore libero molestias consectetur molestiae at totam, non
          exercitationem eaque Lorem ipsum dolor sit amet consectetur
          adipisicing elit.
        </p>

        <div className="achievement">
          <div>
            <h2>5B</h2>
            <p>Assets</p>
          </div>
          <div>
            <h2>2</h2>
            <p>Branches</p>
          </div>
          <div>
            <h2>20+</h2>
            <p>Projects</p>
          </div>
        </div>
      </article>

      <section className="mini-projects">
        <div></div>
        <div></div>
        <div></div>
      </section>
    </section>
  );
};

export default Home;
