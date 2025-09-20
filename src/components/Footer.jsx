import React from "react";
import "../css/footer.css";

const Footer = () => {
  const [email, setEmail] = React.useState("example@gmail.com");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("You have subscribed to email notifications");
  };

  return (
    <footer id="contact">
      <article className="reg">
        <div className="stay-connected">
          <h3>Stay Connected</h3>
          <p>Get latest updates on new offers and updates</p>
        </div>
        {/* <div className="footer-reg"> */}
        <form action="" className="reg-form">
          <input type="text" name="email" id="email" placeholder={email} />
          <button onClick={handleSubscribe}>Subscribe</button>
        </form>
        {/* </div> */}
      </article>

      <article className="quick-links">
        <div className="icons-container">
          <a href="https://www.instagram.com">
            <i class="fa-brands fa-instagram"></i>
          </a>

          <a href="https://whatsapp.com">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
          <i class="fa-brands fa-linkedin"></i>
        </div>
      </article>
      <p> &copy; Real Maax Properties All rights reserved 2025</p>
    </footer>
  );
};

export default Footer;
