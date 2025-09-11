import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Services from "./pages/Services.jsx";

function App() {
  return (
    <Router>
      <Nav />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />
          {/* <Route path="/why-choose-us" element={<WhyUs />} />
          <Route path="/about" element={<Contact />} /> */}
        </Routes>
        <a href="#" className="back-to-top">
          Top
        </a>
        <Footer />
        {/* <div style={{ border: "1px solid red", minHeight: "40rem" }}></div> */}
      </div>
    </Router>
  );
}
export default App;
