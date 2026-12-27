import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
// import './App.css'

// Layouts & routes
import PublicLayout from "./components/Layouts/PublicLayout/PublicLayout";

import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactUs from "./pages/ContactUs/ContactUs";
import Machinery from "./components/Features/Machinery&Dies/Machinery";
import Gallery from "./pages/Gallery/Gallery";
import Enquiry from "./pages/Enquiry/Enquiry";
import Products from "./pages/Products/Products";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/machinery" element={<Machinery />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/dies-gallery" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/cad-cam-designs" element={<Navigate to="/" replace />} />
          <Route path="/services-industries" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
