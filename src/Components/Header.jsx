import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Header() {
  const [activeLink, setActiveLink] = useState("#home");

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
  ];

  const handleClick = (href) => {
    setActiveLink(href);
  };

  return (
    <motion.header
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="logo"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        STARGATE
      </motion.div>

      <nav className="nav-links">
        {navLinks.map((link, i) => (
          <motion.a
            key={i}
            href={link.href}
            className={activeLink === link.href ? "active" : ""}
            onClick={() => handleClick(link.href)}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            {link.label}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}
