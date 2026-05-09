import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import Home from '@/src/pages/Home';
import About from '@/src/pages/About';
import Services from '@/src/pages/Services';
import Garbhsanskar from '@/src/pages/GarbhsanskarPage';
import BookAppointment from '@/src/pages/BookAppointment';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-secondary/20 selection:text-primary">
        <ScrollToTop />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/garbhsanskar" element={<Garbhsanskar />} />
            <Route path="/book" element={<BookAppointment />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
