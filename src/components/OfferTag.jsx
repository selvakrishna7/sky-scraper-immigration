import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import "./OfferTag.css";

export default function OfferTag() {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div className="glass-offer">
      <button
        className="glass-offer-close"
        onClick={() => setShow(false)}
        aria-label="Close offer"
      >
        <X size={17} />
      </button>

      <div className="glass-offer-top">
        <span className="glass-offer-icon">
          <Sparkles size={14} />
        </span>
        <span>EXCLUSIVE OFFER</span>
      </div>

      <div className="glass-offer-main">
        <div className="glass-offer-discount">
          <span>20</span>
          <div>
            <strong>%</strong>
            <small>OFF</small>
          </div>
        </div>

        <div className="glass-offer-details">
          <h3>Your Journey, Our Priority.</h3>
          <p>Special discount on all visa services.</p>
        </div>
      </div>

      <div className="glass-offer-bottom">
        <span className="glass-offer-brand">
          SKY SCRAPER <b>CAREER HUB</b>
        </span>

        <Link to="/#contact" className="glass-offer-button">
          CLAIM NOW
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="glass-offer-glow" />
    </div>
  );
}