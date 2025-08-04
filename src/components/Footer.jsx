import React from 'react';
import '../styles/Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaArrowUp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="ng-footer">
      <div className="ng-footer-container">
        <div className="ng-footer-columns">

          {/* Column 1: About */}
          <div className="footer-section">
            <h4>Hope for All</h4>
            <p>
              Navgurukul is a non-profit initiative committed to creating a more equitable society
              by providing free residential education.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/" style={{textDecoration: 'none'}}>Home</a></li>
              <li><a href="/about" style={{textDecoration: 'none'}}>About Us</a></li>
              <li><a href="/council&details" style={{textDecoration: 'none'}}>Council & Details</a></li>
              <li><a href="/blogs" style={{textDecoration: 'none'}}>Blogs</a></li>
              <li><a href="/enroll" style={{textDecoration: 'none'}}>Enroll</a></li>
              <li><a href="/contact" style={{textDecoration: 'none'}}>Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>No. 68/16A of Halanayakana Halli village Varthur,<br />
              East, Taluk, Uttarahalli Hobli,<br />
              Bengaluru, Karnataka 560035</p>
            <p>📞 +91 88615 53413</p>
            <p>🌐 <a href="https://www.navgurukul.org/" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none'}}>www.navgurukul.org</a></p>
          </div>

          {/* Column 4: Social Icons */}
          <div className="footer-section">
            <h4>Follow us</h4>
            <div className="social-icons">
              <a href="https://www.facebook.com/navgurukul" target="_blank" rel="noopener noreferrer" ><FaFacebookF /></a>
              <a href="https://twitter.com/navgurukul" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://www.instagram.com/navgurukul/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://www.linkedin.com/company/navgurukul/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            </div>
          </div>

        </div>

        <hr />

        <div className="ng-footer-bottom">
          <p>&copy; 2025 Navgurukul Foundation. All rights reserved. | <a href="/privacy" style={{textDecoration: 'none'}}>Privacy Policy</a> | <a href="/terms" style={{textDecoration: 'none'}}>Terms of Service</a></p>
          <a href="#" className="go-top" style={{textDecoration: 'none'}}><FaArrowUp /> Go to Top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
