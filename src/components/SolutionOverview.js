import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiZap, FiShield, FiTrendingUp } from 'react-icons/fi';

const SolutionOverview = ({ translations }) => {
  const solutions = [
    {
      icon: FiCheckCircle,
      title: 'Unified Platform',
      description: 'Single point of access for all government services',
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: FiZap,
      title: 'Real-time Tracking',
      description: 'Live updates on request status and progress',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: FiShield,
      title: 'Transparent Process',
      description: 'Complete visibility into service delivery',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: FiTrendingUp,
      title: 'Improved Efficiency',
      description: 'Faster resolution and better citizen satisfaction',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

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
            {translations.solution.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {translations.solution.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${solution.bgColor} rounded-xl p-6 text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${solution.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <solution.icon className={`w-8 h-8 ${solution.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {solution.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Impact Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                3-5 Days
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Average resolution time
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                95%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Citizen satisfaction rate
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                80%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Reduction in processing time
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionOverview;

