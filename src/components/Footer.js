import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiSun,
  FiMoon,
  FiArrowUp
} from 'react-icons/fi';

const Footer = ({ 
  isDarkMode, 
  toggleDarkMode, 
  currentLanguage, 
  onLanguageChange, 
  languages 
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Live Map', href: '#map' },
    { name: 'Feedback', href: '#feedback' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Water Supply', href: '#' },
    { name: 'Electricity', href: '#' },
    { name: 'Road Repair', href: '#' },
    { name: 'Waste Management', href: '#' },
    { name: 'Emergency Services', href: '#' }
  ];

  const departments = [
    { name: 'Municipal Corporation', href: '#' },
    { name: 'Public Works', href: '#' },
    { name: 'Health Department', href: '#' },
    { name: 'Education Department', href: '#' },
    { name: 'Transport Department', href: '#' }
  ];

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FiYoutube, href: '#', label: 'YouTube' }
  ];

  // const currentLang = languages.find(lang => lang.code === currentLanguage);

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold">Citizen Hub</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              One-stop platform for all urban services. Making government accessible, transparent, and efficient for every citizen.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FiMapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="text-gray-400">
                  Sector 10, New Delhi, 110001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="text-gray-400">
                  +91-11-23456789
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span className="text-gray-400">
                  support@citizenhub.gov.in
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Departments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-800"
        >
          <h3 className="text-lg font-semibold mb-6 text-center">Partner Departments</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {departments.map((dept, index) => (
              <a
                key={index}
                href={dept.href}
                className="text-center p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-300"
              >
                <span className="text-sm text-gray-400 hover:text-white">
                  {dept.name}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm"
            >
              © 2024 Citizen Hub. All rights reserved. | Made with ❤️ for Indian Citizens
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              {/* Language Selector */}
              <div className="flex items-center space-x-3">
                <FiGlobe className="w-5 h-5 text-gray-400" />
                <select
                  value={currentLanguage}
                  onChange={(e) => onLanguageChange(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:bg-gray-700"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-gray-800 text-white">
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleDarkMode}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleDarkMode();
                  }
                }}
                className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <FiSun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <FiMoon className="w-4 h-4 text-gray-400" />
                )}
              </motion.button>

              {/* Back to Top */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToTop();
                  }
                }}
                className="p-2 bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors duration-300"
                aria-label="Back to top"
              >
                <FiArrowUp className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>

          {/* Additional Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-4 pt-4 border-t border-gray-800"
          >
            <div className="flex flex-wrap justify-center space-x-6 text-sm">
              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                Accessibility
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                Help Center
              </button>
              <button className="text-gray-400 hover:text-white transition-colors duration-300">
                Report Issue
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
