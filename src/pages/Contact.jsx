import React from 'react'
import "../css/contact.css"
import Footer from "../components/Footer"

const Contact = () => {
		return (
      <section className="contact">
        <article className="section-intro">
          <h2>Contact us</h2>
        </article>

        <article className="contact-flex">
          <form action="" className="contact-form">
            <h2>Let's Hear your Opinion!</h2>
            <h3 style={{textAlign:"center"
            }}>From general inquiries to investment talks, we are here.</h3>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First Name"
            />

            <input
              type="text"
              name="lastname"
              id="lastName"
              placeholder="Last Name"
            />

            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email Address"
            />

            <input
              type="number"
              name="phoneNumber"
              id="firstName"
              placeholder="Phone Number"
            />

            <input
              type="text"
              name="message"
              id="message"
              placeholder="Message"
              className="message"
            />
            <button>Submit</button>
          </form>
          <div className="offices">
            <div className="office">
              <h3>General Enquiries</h3>
              <p>+234 812 3456 789</p>
            </div>
            <div className="office">
              <h3>General Enquiries</h3>
              <p>+234 812 3456 789</p>
            </div>
            <div className="office">
              <h3>General Enquiries</h3>
              <p>+234 812 3456 789</p>
            </div>
          </div>
        </article>
        <Footer />
      </section>
    );
}

export default Contact