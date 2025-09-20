import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiGlobe, 
  FiWifiOff, 
  FiArrowUp, 
  FiHome, 
  FiEye, 
  FiShield, 
  FiPhone, 
  FiVolume2,
  FiCheckCircle,
  FiUser
} from 'react-icons/fi';

const ExtendedFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: FiGlobe,
      title: 'Multi-Language Support',
      description: 'Available in 12+ Indian languages',
      details: 'Complete interface translation in Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, and more regional languages.',
      benefits: ['12+ languages', 'Regional dialects', 'Voice navigation'],
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      demo: 'languages'
    },
    {
      icon: FiWifiOff,
      title: 'Offline & SMS Support',
      description: 'Works without internet connection',
      details: 'Submit requests offline and sync when connected. SMS integration for feature phone users with no internet access.',
      benefits: ['Offline submission', 'SMS integration', 'Auto-sync'],
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      demo: 'offline'
    },
    {
      icon: FiArrowUp,
      title: 'Grievance Escalation',
      description: 'Automatic escalation for delayed requests',
      details: 'System automatically escalates unresolved requests to senior officials and tracks escalation timelines.',
      benefits: ['Auto-escalation', 'Senior oversight', 'Timeline tracking'],
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      demo: 'escalation'
    },
    {
      icon: FiHome,
      title: 'Local Body Integration',
      description: 'Connect with municipal corporations',
      details: 'Direct integration with local municipal bodies, panchayats, and district administrations for seamless service delivery.',
      benefits: ['Municipal integration', 'Panchayat support', 'District coordination'],
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      demo: 'integration'
    },
    {
      icon: FiEye,
      title: 'Accessibility Features',
      description: 'Inclusive design for all citizens',
      details: 'Screen reader support, voice navigation, high contrast mode, and large text options for differently-abled citizens.',
      benefits: ['Screen reader support', 'Voice navigation', 'High contrast mode'],
      color: 'from-orange-500 to-amber-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      demo: 'accessibility'
    },
    {
      icon: FiShield,
      title: 'Data Privacy & Security',
      description: 'Bank-grade security for citizen data',
      details: 'End-to-end encryption, GDPR compliance, and transparent data usage policies to protect citizen privacy.',
      benefits: ['End-to-end encryption', 'GDPR compliance', 'Data transparency'],
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
      demo: 'security'
    },
    {
      icon: FiPhone,
      title: 'Emergency Service Links',
      description: 'Quick access to emergency services',
      details: 'One-tap access to police, fire, ambulance, and other emergency services with location sharing.',
      benefits: ['One-tap access', 'Location sharing', 'Emergency routing'],
      color: 'from-red-600 to-red-700',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      demo: 'emergency'
    },
    {
      icon: FiVolume2,
      title: 'Awareness Campaigns',
      description: 'Government schemes and initiatives',
      details: 'Information about new government schemes, public awareness campaigns, and citizen engagement programs.',
      benefits: ['Scheme information', 'Awareness campaigns', 'Citizen engagement'],
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      demo: 'campaigns'
    }
  ];

  const mockLanguages = [
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', users: '45%' },
    { code: 'en', name: 'English', flag: '🇺🇸', users: '30%' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩', users: '8%' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳', users: '6%' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳', users: '5%' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳', users: '3%' },
    { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳', users: '2%' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳', users: '1%' }
  ];

  const mockOfflineData = [
    { request: 'Water leak in Sector 15', status: 'pending_sync', time: '2 hours ago' },
    { request: 'Street light repair', status: 'synced', time: '1 day ago' },
    { request: 'Garbage collection', status: 'pending_sync', time: '3 hours ago' }
  ];

  const mockEscalationData = [
    { request: 'Broken water pipe', level: 'Department Head', days: 5, status: 'escalated' },
    { request: 'Road repair delay', level: 'Municipal Commissioner', days: 7, status: 'resolved' },
    { request: 'Electricity outage', level: 'Supervisor', days: 2, status: 'in_progress' }
  ];

  const mockEmergencyContacts = [
    { name: 'Police', number: '100', icon: '🚔', response: '5 min' },
    { name: 'Fire', number: '101', icon: '🚒', response: '8 min' },
    { name: 'Ambulance', number: '102', icon: '🚑', response: '6 min' },
    { name: 'Women Helpline', number: '1091', icon: '👮‍♀️', response: '2 min' }
  ];

  const mockCampaigns = [
    { title: 'Digital India Initiative', type: 'scheme', participants: '10K+', status: 'active' },
    { title: 'Swachh Bharat Abhiyan', type: 'campaign', participants: '25K+', status: 'ongoing' },
    { title: 'Water Conservation Week', type: 'awareness', participants: '5K+', status: 'upcoming' }
  ];

  const renderDemo = (demoType) => {
    switch (demoType) {
      case 'languages':
        return (
          <div className="space-y-3">
            {mockLanguages.map((lang, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{lang.flag}</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {lang.name}
                  </span>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {lang.users}
                </span>
              </motion.div>
            ))}
          </div>
        );
      
      case 'offline':
        return (
          <div className="space-y-3">
            {mockOfflineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {item.request}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {item.time}
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  item.status === 'synced' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                    : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                }`}>
                  {item.status === 'synced' ? 'Synced' : 'Pending'}
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'escalation':
        return (
          <div className="space-y-3">
            {mockEscalationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {item.request}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    item.status === 'resolved' 
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                      : item.status === 'escalated'
                      ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                      : 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Escalated to: {item.level} • {item.days} days
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'emergency':
        return (
          <div className="grid grid-cols-2 gap-3">
            {mockEmergencyContacts.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-center border-2 border-red-200 dark:border-red-800"
              >
                <div className="text-2xl mb-1">{contact.icon}</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {contact.name}
                </div>
                <div className="text-lg font-bold text-red-600 dark:text-red-400">
                  {contact.number}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Avg: {contact.response}
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'campaigns':
        return (
          <div className="space-y-3">
            {mockCampaigns.map((campaign, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 dark:text-white text-sm">
                    {campaign.title}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    campaign.status === 'active' 
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                      : campaign.status === 'ongoing'
                      ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                      : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {campaign.type} • {campaign.participants} participants
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      default:
        return (
          <div className="text-center py-8">
            <FiCheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Feature implementation details and demo coming soon
            </p>
          </div>
        );
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Extended Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Advanced capabilities that ensure inclusivity, accessibility, and comprehensive service coverage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setActiveFeature(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFeature(index);
                  }
                }}
                className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
                  activeFeature === index 
                    ? `${feature.bgColor} shadow-lg transform scale-105` 
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium">
                      <span>Explore feature</span>
                      <FiArrowUp className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Feature Demo */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${features[activeFeature].color} rounded-2xl mb-6`}>
                  {React.createElement(features[activeFeature].icon, { className: "w-8 h-8 text-white" })}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {features[activeFeature].title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {features[activeFeature].details}
                </p>

                <div className="space-y-3 mb-8">
                  {features[activeFeature].benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <FiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Demo */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiUser className="w-5 h-5 mr-2 text-primary-500" />
                    Feature Demo
                  </h4>
                  {renderDemo(features[activeFeature].demo)}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtendedFeatures;
