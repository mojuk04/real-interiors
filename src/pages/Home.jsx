import React from "react";
import "../css/home.css";
import image from "../../public/images/realmaax.jpg";
import abtImg from "../../public/images/realmaax.jpg";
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
            At Real Maax, we know the hassle involved in getting your apartment,
            our pride is in the completion of projects and we believe in the
            every project is unique and has their specific purposes
          </p>
          <p>
            The best real estate decisions start here. The right property choice
            is more than just an investment; it’s a strategic move to build
            lasting wealth. Every decision counts, and with our expertise
            guiding you, your success is inevitable.
            {/* At MKH Properties Limited,
            we don’t just develop real estate we create opportunities that span
            continents. Explore our estates, join our journey, and invest in a
            future rooted in Nigeria’s vibrant market. Your story starts here. */}
          </p>
        </div>
      </article>

      <section className="mini-projects">
        <div></div>
      </section>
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
