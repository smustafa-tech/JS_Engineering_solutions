import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import './App.css'

// Layouts & routes
import PublicLayout from "./components/Layouts/PublicLayout/PublicLayout";

import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import ContactUs from "./pages/ContactUs/ContactUs";
import DiesGallery from "./pages/DiesGallery/DiesGallery";
import Machinery from "./components/Features/Machinery&Dies/Machinery";
import Designs from "./components/Features/Designs/Designs";
import Gallery from "./pages/Gallery/Gallery";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/machinery" element={<Machinery />} />
          <Route path="/cad-cam-designs" element={<Designs />} />
          <Route path="/dies-gallery" element={<DiesGallery />} />
          <Route path="/gallery" element={<Gallery />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
