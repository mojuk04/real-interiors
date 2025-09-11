import React from "react";
import "../css/footer.css";

const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("You have subscribed to email notifications");
  };
  return (
    <footer id="contact">
      <article className="email-reg">
        <div className="stay-connected">
          <h3>Stay Connected</h3>
          <p>Get latest updates on new offers and updates</p>
        </div>
        <div className="footer-reg">
          <form action="" className="footer-reg-form">
            <input
              type="text"
              name="email"
              id="email"
              placeholder="youremail@mail.com"
            />
            <button onClick={handleSubscribe}>Subscribe</button>
          </form>
        </div>
      </article>

      <article className="quick-links"></article>
      <p> &copy; Real Maax Properties All rights reserved 2025</p>
    </footer>
  );
};

export default Footer;
