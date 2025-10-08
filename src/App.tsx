import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import AboutUs from './pages/AboutUs.tsx';
import OnlyImages from './pages/OnlyImages.tsx';
import ImageAndText from './pages/ImageAndText.tsx';

function App(): React.JSX.Element {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/images" element={<OnlyImages />} />
            <Route path="/image-text" element={<ImageAndText />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
