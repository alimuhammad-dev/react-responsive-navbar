import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";

const Home = () => {
  return (
    <section className="hero_section">
      <p>Welcome To</p>
      <h1>Syed Enterprises</h1>
    </section>
  );
};

const About = () => {
  return (
    <section className="hero_section">
    <p>Welcome To</p>
      <h1>About page</h1>
    </section>
  );
};

const Services = () => {
  return (
    <section className="hero_section">
      <p>Welcome To</p>
      <h1>Services page</h1>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="hero_section">
       <p>Welcome To</p>
      <h1>Contact page</h1>
    </section>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;