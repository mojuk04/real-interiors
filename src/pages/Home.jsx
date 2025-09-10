import React from "react";
import "../css/home.css";
import image from "../../public/images/realmaax.jpg";
const Home = () => {
  return (
    <section className="home-page">
      <article className="intro">
        <div className="intro-ctn">
          <h1 className="intro-h">Real Maax Properties</h1>
          <p className="intro-p">
            The Future of Estate and Property Management.
          </p>
        </div>
      </article>

      <article className="abt">
        <p className="abt-p">
          At Real Maax we pride in successful completion of projects <br />
          We do not just
          <br />
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis,
          eos?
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
