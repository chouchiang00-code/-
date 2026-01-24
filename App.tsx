import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeLanding from './components/HomeLanding';
import Heritage from './components/Heritage';
import Study from './components/Study';
import Performance from './components/Performance';
import Wellness from './components/Wellness';
import Festivals from './components/Festivals';
import About from './components/About';
import WellnessShop from './components/WellnessShop';
import DigitalStudio from './components/DigitalStudio';
import DigitalArchive from './components/DigitalArchive';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { VoiceAgent } from './components/VoiceAgent';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#F9F7F2]">
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomeLanding />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/study" element={<Study />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/wellness" element={<Wellness />} />
              <Route path="/festivals" element={<Festivals />} />
              {/* WellnessShop handles its own padding now */}
              <Route path="/shop" element={<WellnessShop />} />
              <Route path="/about" element={<About />} />
              <Route path="/digital" element={<DigitalStudio />} />
              <Route path="/archive" element={<DigitalArchive />} />
              
              {/* Backward compatibility routes */}
              <Route path="/ich" element={<Heritage />} />
            </Routes>
          </main>
          <VoiceAgent />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;