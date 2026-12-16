import { ArrowUpRight, Globe2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const handleSectionClick = (section) => {
    if (window.location.pathname !== "/") {
      navigate("/#" + section);
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a
              href="/"
              className="footer-logo"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              <span className="footer-logo-mark">
                <Globe2 size={26} />
              </span>

              <span>
                <strong>SKY SCRAPER</strong>
                <small>Career Hub</small>
              </span>
            </a>

            <p>
              Helping you explore international opportunities through
              personalized visa and Career Hub guidance.
            </p>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h4>Explore</h4>

            {["home", "about", "services", "destinations"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSectionClick(item)}
              >
                {item === "home"
                  ? "Home"
                  : item === "about"
                  ? "About Us"
                  : item === "services"
                  ? "Our Services"
                  : "Destinations"}
              </button>
            ))}
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Our Services</h4>

            <button onClick={() => handleSectionClick("work-permit")}>
              Work Permit
            </button>

            <button onClick={() => handleSectionClick("visit-visa")}>
              Visit Visa
            </button>

            <button onClick={() => handleSectionClick("business-visa")}>
              Business Visa
            </button>

            <button onClick={() => handleSectionClick("student-visa")}>
              Student Visa
            </button>

            <button onClick={() => handleSectionClick("permanent-residency")}>
              Permanent Residency
            </button>
          </div>

          {/* Get Started */}
          <div className="footer-column">
            <h4>Get Started</h4>

            <p>
              Have questions about your international plans?
            </p>

            <button
              className="footer-contact-link"
              onClick={() => handleSectionClick("contact")}
            >
              Request Consultation <ArrowUpRight size={17} />
            </button>

            <button onClick={() => handleSectionClick("faq")}>
              Frequently Asked Questions
            </button>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {currentYear} SKY SCRAPER Career Hub. All rights reserved.
          </p>

          <button onClick={() => handleSectionClick("home")}>
            Back to top ↑
          </button>

        </div>

        {/* Disclaimer */}
        <p className="footer-disclaimer">
          Career Hub information and guidance are subject to applicable
          laws and government requirements. Visa decisions are made by the
          relevant authorities. No approval or Career Hub outcome is
          guaranteed.
        </p>

        {/* Legal Links */}
        <div className="footer-legal-links">
          <Link to="/legal#privacy">
            Privacy Policy
          </Link>

          <span>|</span>

          <Link to="/legal#terms">
            Terms & Conditions
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;