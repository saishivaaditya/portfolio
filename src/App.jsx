import { useEffect } from 'react';
import feather from 'feather-icons';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CreativeFocus from './components/CreativeFocus';
import Education from './components/Education';
import CodingProfiles from './components/CodingProfiles';
import Courses from './components/Courses';
import Philosophy from './components/Philosophy';
import CaseStudies from './components/CaseStudies';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Initialize feather icons on load
    feather.replace();
  }, []);

  return (
    <>
      {/* Background Elements */}
      <div className="bg-gradient-1"></div>
      <div className="bg-gradient-2"></div>

      <Navbar />

      <main>
        <Hero />
        <CreativeFocus />
        <Education />
        <CodingProfiles />
        <Courses />
        <Philosophy />
        <CaseStudies />
      </main>

      <Footer />
    </>
  );
}

export default App;
