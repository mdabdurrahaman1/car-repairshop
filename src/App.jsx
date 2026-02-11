import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayouts from './layouts/MainLayouts';
import SignIn from './pages/SignIn'; 
import SignUp from './pages/SignUp';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer' // Footer import thakbe
import Gallery from './components/Gallery' // Footer import thakbe

// Home page-e Footer thakar dorkar nai jodi amra seta Layout-e niye jai
const Home = () => (
  <div>
    <Hero />
    <About />
    <Services />
    <Reviews/>
    <Contact/>
    <Gallery/>
    {/* Ekhon theke ekhane Footer deyar dorkar nai */}
  </div>
);

function App() {
  return (
    <MainLayouts>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/gallery" element={<Gallery />} />

        {/* Footer-ke alada Route-e rakhar dorkar nai */}
      </Routes>
      
      {/* Footer-ke ekhane boshale seta shob page-ei pabe */}
      <Footer /> 
    </MainLayouts>
  );
}

export default App;