import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Treatments from "./pages/Treatments.jsx";
import Treatment from "./pages/Treatment.jsx";
import Clinic from "./pages/Clinic.jsx";
import Reviews from "./pages/Reviews.jsx";
import Visit from "./pages/Visit.jsx";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="app">
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:id" element={<Treatment />} />
          <Route path="/clinic" element={<Clinic />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
