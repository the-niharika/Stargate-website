import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLinkedin,
  faTwitter,
  faInstagram,
  faGithub,
  faFacebook,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';
import {
  faEnvelope,
  faPhone,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000); // auto-hide modal after 3s
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="footer-container">

        {/* Left - Company Info */}
        <motion.div className="footer-left" initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}>
          <h3>Stargate IT Consulting</h3>
          <p>
            We are leaders in the globalization of services and technology.
            <br />
            A pioneer in managing business processes for companies around the world.
          </p>
          <br />
          <div className="social-icons">
            <motion.a href="https://linkedin.com" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2 }}>
              <FontAwesomeIcon icon={faLinkedin} />
            </motion.a>
            <motion.a href="https://twitter.com" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2 }}>
              <FontAwesomeIcon icon={faTwitter} />
            </motion.a>
            <motion.a href="https://facebook.com" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2 }}>
              <FontAwesomeIcon icon={faFacebook} />
            </motion.a>
            <motion.a href="https://instagram.com" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2 }}>
              <FontAwesomeIcon icon={faInstagram} />
            </motion.a>
            <motion.a href="https://github.com" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2 }}>
              <FontAwesomeIcon icon={faGithub} />
            </motion.a>
          </div>
        </motion.div>

        {/* Middle - Quick Links */}
        <motion.div className="footer-middle" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} viewport={{ once: true }}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </motion.div>

        {/* Useful Links */}
        <motion.div className="footer-middle" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} viewport={{ once: true }}>
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </motion.div>

        {/* Right - Newsletter */}
        <motion.div
          className="footer-right"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h4>Subscribe to Newsletter</h4>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input type="email" placeholder="Enter your email" required />
            <motion.button
              type="submit"
              className="subscribe-btn"
              whileTap={{ scale: 0.95 }}
            >
              <FontAwesomeIcon icon={faPaperPlane} /> Subscribe
            </motion.button>
          </form>

          {/* === Popup Modal === */}
          {subscribed && (
            <motion.div
              className="popup-modal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="popup-content">
                <h3>You're Subscribed!</h3>
                <p>
                  Your email has been successfully subscribed. You'll now receive the latest updates regarding <strong>Stargate</strong>.
                </p>
              </div>
            </motion.div>
          )}

          <p className="footer-contact">
            <FontAwesomeIcon icon={faPhone} /> +91 98765 43210<br />
            <FontAwesomeIcon icon={faEnvelope} /> contact@stargateit.com
          </p>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <motion.div className="footer-bottom" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }}>
        <p className="footer-copy">© 2025 Stargate IT Consulting. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#cookies">Cookies</a>
        </div>
      </motion.div>

      {/* Floating WhatsApp & Phone Container */}
      <motion.div
        className="floating-container"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <motion.a
          href="https://wa.me/919876543210"
          className="floating-icon whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          title="WhatsApp Us"
        >
          <FontAwesomeIcon icon={faWhatsapp} />
        </motion.a>

        {/* Vertical Bar */}
        <div className="icon-divider"></div>

        <motion.a
          href="tel:+919876543210"
          className="floating-icon phone"
          whileHover={{ scale: 1.1 }}
          title="Call Us"
        >
          <FontAwesomeIcon icon={faPhone} />
        </motion.a>
      </motion.div>
    </motion.footer>
  );
}
