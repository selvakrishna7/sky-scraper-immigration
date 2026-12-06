import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import CountryDetails from "./components/CountryDetails";
import OfferTag from "./components/OfferTag";

import "./App.css";

// Scroll to top or requested section on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollToSection = () => {
        const element = document.querySelector(hash);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      };

      requestAnimationFrame(scrollToSection);
    } else {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [pathname, hash]);

  return null;
}

// Main Website
function MainWebsite() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Services />
        <Destinations />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

// Application
function App() {
  return (
    <BrowserRouter>
      {/* Global Scroll Handler */}
      <ScrollToTop />

      {/* Global Premium Glass Offer Card */}
      <OfferTag />

      {/* Website Routes */}
      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={<MainWebsite />}
        />

        {/* Service Details */}
        <Route
          path="/services/:serviceId"
          element={
            <>
              <Navbar />
              <ServiceDetail />
              <Footer />
            </>
          }
        />

        {/* Country Details */}
        <Route
          path="/destinations/:countryName"
          element={
            <>
              <Navbar />
              <CountryDetails />
              <Footer />
            </>
          }
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <>
              <Navbar />

              <main className="not-found-page">
                <h1>Page Not Found</h1>

                <p>
                  The page you're looking for doesn't exist.
                </p>

                <a href="/">
                  Back to Home
                </a>
              </main>

              <Footer />
            </>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;