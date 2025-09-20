import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiLayers, 
  FiActivity, 
  FiSmartphone, 
  FiAlertTriangle, 
  FiMessageSquare,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiUser
} from 'react-icons/fi';

const CoreFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: FiLayers,
      title: 'Unified Platform',
      description: 'Single dashboard for all government services',
      details: 'Access water, electricity, waste management, road repairs, and more from one place. No more running between different departments.',
      benefits: ['One login for all services', 'Centralized request history', 'Cross-department coordination'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: FiActivity,
      title: 'Progress Tracking',
      description: 'Real-time updates on your requests',
      details: 'Track the status of your requests with live updates, estimated completion times, and department assignments.',
      benefits: ['Real-time status updates', 'Estimated completion times', 'Department notifications'],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: FiSmartphone,
      title: 'Easy Access',
      description: 'Mobile-first design for everyone',
      details: 'Optimized for smartphones with offline capabilities and SMS integration for feature phone users.',
      benefits: ['Mobile-optimized interface', 'Offline request submission', 'SMS notifications'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: FiAlertTriangle,
      title: 'Emergency Prioritization',
      description: 'Urgent issues get immediate attention',
      details: 'Emergency requests are automatically prioritized and routed to the appropriate department with real-time alerts.',
      benefits: ['Automatic prioritization', 'Real-time alerts', 'Emergency routing'],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      icon: FiMessageSquare,
      title: 'Feedback System',
      description: 'Two-way communication with departments',
      details: 'Provide feedback on service quality, rate your experience, and help improve government services.',
      benefits: ['Service rating system', 'Feedback collection', 'Quality improvement'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const mockProgressData = [
    { step: 'Submitted', status: 'completed', time: '2 hours ago' },
    { step: 'Under Review', status: 'completed', time: '1 hour ago' },
    { step: 'Assigned', status: 'in-progress', time: '30 minutes ago' },
    { step: 'In Progress', status: 'pending', time: 'Estimated: 2 hours' },
    { step: 'Completed', status: 'pending', time: 'Estimated: 4 hours' }
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Core Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Essential features that make government services accessible, transparent, and efficient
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
                      <span>Learn more</span>
                      <FiArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Feature Details */}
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

                {/* Progress Tracking Demo */}
                {activeFeature === 1 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Live Progress Tracking
                    </h4>
                    <div className="space-y-4">
                      {mockProgressData.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            item.status === 'completed' 
                              ? 'bg-green-500 text-white' 
                              : item.status === 'in-progress'
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                          }`}>
                            {item.status === 'completed' ? (
                              <FiCheckCircle className="w-4 h-4" />
                            ) : item.status === 'in-progress' ? (
                              <FiClock className="w-4 h-4" />
                            ) : (
                              <span className="text-xs font-bold">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {item.step}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {item.time}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Emergency Demo */}
                {activeFeature === 3 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Emergency Response
                    </h4>
                    <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <FiAlertTriangle className="w-5 h-5 text-red-500" />
                        <span className="font-semibold text-red-700 dark:text-red-400">
                          Urgent Request Detected
                        </span>
                      </div>
                      <p className="text-sm text-red-600 dark:text-red-300">
                        Broken manhole cover - Safety hazard
                      </p>
                      <div className="mt-2 text-xs text-red-500 dark:text-red-400">
                        Auto-escalated to Emergency Services • ETA: 30 minutes
                      </div>
                    </div>
                  </div>
                )}

                {/* Feedback Demo */}
                {activeFeature === 4 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Recent Feedback
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-1">
                          <FiUser className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            Rajesh Kumar
                          </span>
                          <div className="flex text-yellow-400">
                            {'★'.repeat(5)}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          "Water issue resolved quickly. Great service!"
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;

