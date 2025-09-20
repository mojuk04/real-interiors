import React from "react";
import "../css/home.css";
import image from "../../public/images/realmaax.jpg";
import abtImg from "../../public/images/realmaax.jpg";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <section className="home-page">
      <article className="intro">
        <div className="intro-ctn">
          <h1 className="intro-h">Real Maax Properties</h1>
          <p className="intro-p">
            The Future of Estate and Property Management.
          </p>
          <p
            style={{
              maxWidth: "80vw",
              marginTop: "0.25rem",
              margin: "auto",
              textAlign: "center",
            }}
          >
            Estate Management | Renovations | Affordable Housing{" "}
          </p>
        </div>
      </article>

      <article className="abt">
        <div className="abt-img">
          <img src={abtImg} />
        </div>
        <div className="abt-text">
          <h2>Let us help you</h2>
          <p>
            The next step with us is the right step, we know the hassle involved
            in getting or setting up your apartment, our pride is in successful
            projects and we believe in the every project is unique and has their
            specific purposes
          </p>
          <p>
            The next step is the right step, at Real Maax properties, your needs
            are seen as unique to just you and we provide unique solutions.
          </p>
          <button className="abt-btn">Book a free consultation today</button>
        </div>
      </article>

      <section className="mini-projects">
        <div></div>
      </section>
      <Footer />
    </section>
  );
};

export default Home;

{
  /*
  <p className="abt-p">
          At Real Maax we pride in successful completion of projects
          <br />
          The big housing decisions starts here, are you going to join the
          moving train now or will you leave your hosuing decisions to some
          agents who don't understand how the real estate works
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
  */
}
