import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiClock, FiUsers, FiX } from 'react-icons/fi';

const ProblemStatement = ({ translations }) => {
  const problems = [
    {
      icon: FiUsers,
      title: 'Fragmented Services',
      description: 'Multiple departments with separate systems and processes',
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      icon: FiClock,
      title: 'Long Wait Times',
      description: 'Citizens wait weeks or months for basic service requests',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      icon: FiX,
      title: 'Poor Communication',
      description: 'No updates on request status or resolution timeline',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      icon: FiAlertTriangle,
      title: 'Lack of Transparency',
      description: 'No visibility into department performance or accountability',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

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
            {translations.problem.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {translations.problem.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${problem.bgColor} rounded-xl p-6 text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${problem.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <problem.icon className={`w-8 h-8 ${problem.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                15-30 Days
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Average wait time for basic services
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                40%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Requests that require multiple visits
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                60%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Citizens dissatisfied with service delivery
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemStatement;

