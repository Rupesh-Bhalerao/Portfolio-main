
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from './components/Experince';
import Certificates from './components/Certificate';
function App() {
  return (
    <div className="App">
        
        <Navbar />
        <Hero></Hero>
        <About></About>
        <Skills></Skills>
          <Experience />
        <Projects></Projects>
        <Certificates></Certificates>
        <Contact></Contact>
        <Footer></Footer>
    </div>
  );
}

export default App;
