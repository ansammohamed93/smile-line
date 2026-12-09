import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import DemoNotice from "./components/DemoNotice.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import About from "./pages/About.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import Contact from "./pages/Contact.jsx";
import Treatment from "./pages/Treatment.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir } = useLang();
  return (
    <div className="app" dir={dir}>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Treatment />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Testimonials />} />
          <Route path="/testimonials" element={<Navigate to="/reviews" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <DemoNotice />
      <WhatsAppFloat />
    </div>
  );
}
