import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiNavigation, 
  FiMap, 
  FiBell, 
  FiAward, 
  FiTruck, 
  FiZap,
  FiTarget,
  FiTrendingUp
} from 'react-icons/fi';

const StandoutFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: FiNavigation,
      title: 'Smart Routing',
      description: 'AI-powered request routing to optimal departments',
      details: 'Our intelligent system analyzes request content and automatically routes it to the most appropriate department, reducing processing time by 60%.',
      benefits: ['AI-powered analysis', 'Automatic routing', 'Reduced processing time'],
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      demo: 'routing'
    },
    {
      icon: FiMap,
      title: 'Live Map',
      description: 'Real-time visualization of city services',
      details: 'Interactive map showing all active requests, resolved issues, and service coverage across the city with real-time updates.',
      benefits: ['Real-time updates', 'Visual tracking', 'City-wide coverage'],
      color: 'from-green-500 to-teal-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      demo: 'map'
    },
    {
      icon: FiBell,
      title: 'Community Alerts',
      description: 'Proactive notifications for local activities',
      details: 'Get notified about scheduled maintenance, road closures, water supply interruptions, and other community events in your area.',
      benefits: ['Proactive notifications', 'Local updates', 'Event scheduling'],
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      demo: 'alerts'
    },
    {
      icon: FiAward,
      title: 'Reward Badges',
      description: 'Gamification for citizen engagement',
      details: 'Earn badges for active participation, quick reporting, and community service. Build your citizen profile and contribute to a better city.',
      benefits: ['Gamification', 'Community recognition', 'Engagement rewards'],
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      demo: 'badges'
    },
    {
      icon: FiTruck,
      title: 'Pop-Up Booths',
      description: 'Mobile help desks for non-digital users',
      details: 'Physical kiosks and mobile units that visit different areas to help citizens who prefer in-person assistance or lack digital access.',
      benefits: ['Physical assistance', 'Digital inclusion', 'Mobile service'],
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      demo: 'booths'
    }
  ];

  const mockRoutingData = [
    { request: 'Water pipeline leak', department: 'Water Department', confidence: 95, time: '2 min' },
    { request: 'Street light not working', department: 'Electricity Department', confidence: 98, time: '1 min' },
    { request: 'Garbage not collected', department: 'Municipal Corporation', confidence: 92, time: '3 min' },
    { request: 'Road pothole', department: 'Public Works Department', confidence: 96, time: '2 min' }
  ];

  const mockAlerts = [
    { type: 'maintenance', title: 'Water Supply Maintenance', area: 'Sector 15-20', time: 'Jan 20, 6 AM - 12 PM' },
    { type: 'closure', title: 'Road Closure Notice', area: 'Main Street', time: 'Jan 22-25, 8 AM - 6 PM' },
    { type: 'event', title: 'Community Cleanup Drive', area: 'Central Park', time: 'Jan 25, 9 AM - 2 PM' }
  ];

  const mockBadges = [
    { name: 'Quick Reporter', icon: '⚡', earned: true, description: 'Reported 5 urgent issues' },
    { name: 'Community Champion', icon: '🏆', earned: true, description: 'Submitted 10+ requests' },
    { name: 'Feedback Hero', icon: '💬', earned: false, description: 'Provide feedback on 15 requests' },
    { name: 'Local Guardian', icon: '🛡️', earned: false, description: 'Help resolve 3 community issues' }
  ];

  const mockBooths = [
    { name: 'Central Market', location: 'Sector 10', status: 'active', services: 3 },
    { name: 'Metro Station', location: 'Rajiv Chowk', status: 'active', services: 2 },
    { name: 'Community Center', location: 'Sector 15', status: 'scheduled', services: 4 }
  ];

  const renderDemo = (demoType) => {
    switch (demoType) {
      case 'routing':
        return (
          <div className="space-y-3">
            {mockRoutingData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {item.request}
                  </span>
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                    {item.confidence}% confidence
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    → {item.department}
                  </span>
                  <span className="text-xs text-blue-600 dark:text-blue-400">
                    {item.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'alerts':
        return (
          <div className="space-y-3">
            {mockAlerts.map((alert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-3 rounded-lg border-l-4 ${
                  alert.type === 'maintenance' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' :
                  alert.type === 'closure' ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500' :
                  'bg-green-50 dark:bg-green-900/20 border-green-500'
                }`}
              >
                <div className="font-medium text-gray-900 dark:text-white text-sm">
                  {alert.title}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {alert.area} • {alert.time}
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'badges':
        return (
          <div className="grid grid-cols-2 gap-3">
            {mockBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-3 rounded-lg text-center ${
                  badge.earned 
                    ? 'bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-300 dark:border-yellow-600' 
                    : 'bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600'
                }`}
              >
                <div className="text-2xl mb-1">{badge.icon}</div>
                <div className="text-xs font-medium text-gray-900 dark:text-white">
                  {badge.name}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {badge.description}
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      case 'booths':
        return (
          <div className="space-y-3">
            {mockBooths.map((booth, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 dark:text-white text-sm">
                    {booth.name}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    booth.status === 'active' 
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                      : 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                  }`}>
                    {booth.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {booth.location} • {booth.services} services
                </div>
              </motion.div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Stand-Out Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Innovative features that set our platform apart and create exceptional citizen experiences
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
                    : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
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
                      <span>See demo</span>
                      <FiZap className="w-4 h-4 ml-1" />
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
                      <FiTarget className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Demo */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FiTrendingUp className="w-5 h-5 mr-2 text-primary-500" />
                    Live Demo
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

export default StandoutFeatures;
