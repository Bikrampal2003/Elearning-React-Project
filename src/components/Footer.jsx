import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaGithub, FaXTwitter, FaYoutube, FaFacebook } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Main */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold mb-3">Main</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">Contact</Link></li>
              <li><Link to="/work-with-us" className="text-light text-decoration-none">Work With Us</Link></li>
              <li><Link to="/blogs" className="text-light text-decoration-none">Blogs</Link></li>
            </ul>
          </div>

          {/* Learn */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold mb-3">Learn</h5>
            <ul className="list-unstyled">
              <li><Link to="/courses" className="text-light text-decoration-none">Courses</Link></li>
              <li><Link to="/ebooks" className="text-light text-decoration-none">eBooks</Link></li>
              <li><Link to="/videos" className="text-light text-decoration-none">Videos</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold mb-3">Legal</h5>
            <ul className="list-unstyled">
              <li><Link to="/terms" className="text-light text-decoration-none">Terms</Link></li>
              <li><Link to="/privacy" className="text-light text-decoration-none">Privacy</Link></li>
              <li><Link to="/refund" className="text-light text-decoration-none">Refund</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold mb-3">Social</h5>
            <ul className="list-unstyled d-flex gap-3">
              <li><a href="https://github.com/Bikrampal2003" target="_blank" rel="noreferrer"><FaGithub size={20} color="#fff" /></a></li>
              <li><a href="https://x.com/BikramP67388138" target="_blank" rel="noreferrer"><FaXTwitter size={20} color="#fff" /></a></li>
              <li><a href="https://www.youtube.com/@THESCIENCEWORLD" target="_blank" rel="noreferrer"><FaYoutube size={20} color="red" /></a></li>
              <li><a href="https://www.facebook.com/hunter.bikram.18" target="_blank" rel="noreferrer"><FaFacebook size={20} color="#1877F2" /></a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <hr className="border-secondary" />
        <div className="text-center mt-3">
          <small className="text-secondary">
            © {new Date().getFullYear()} Smart Water Meter — Crafted with ❤️ in India
          </small>
        </div>
      </div>
    </footer>
  );
}
