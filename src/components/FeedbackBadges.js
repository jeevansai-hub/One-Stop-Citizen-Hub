import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiStar, 
  FiMessageSquare, 
  FiAward, 
  FiSend, 
  FiCheckCircle,
  FiTarget
} from 'react-icons/fi';
import { mockBadges, mockRequests } from '../data/mockData';

const FeedbackBadges = () => {
  const [activeTab, setActiveTab] = useState('feedback');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [selectedRequest, setSelectedRequest] = useState('');
  const [submittedFeedback, setSubmittedFeedback] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Memoize callback function for performance
  const handleSubmitFeedback = useCallback(() => {
    if (rating > 0 && feedback.trim() && selectedRequest) {
      const newFeedback = {
        id: Date.now(),
        request: selectedRequest,
        rating: rating,
        feedback: feedback,
        date: new Date().toLocaleDateString(),
        status: 'submitted'
      };
      
      setSubmittedFeedback(prev => [newFeedback, ...prev]);
      setRating(0);
      setFeedback('');
      setSelectedRequest('');
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 3000);
    }
  }, [rating, feedback, selectedRequest]);

  const getRatingText = (rating) => {
    switch (rating) {
      case 1: return 'Very Poor';
      case 2: return 'Poor';
      case 3: return 'Average';
      case 4: return 'Good';
      case 5: return 'Excellent';
      default: return '';
    }
  };

  const getRatingColor = (rating) => {
    switch (rating) {
      case 1: return 'text-red-500';
      case 2: return 'text-orange-500';
      case 3: return 'text-yellow-500';
      case 4: return 'text-blue-500';
      case 5: return 'text-green-500';
      default: return 'text-gray-400';
    }
  };

  // Memoize badge calculations for performance
  const earnedBadges = useMemo(() => mockBadges.filter(badge => badge.earned), []);
  const availableBadges = useMemo(() => mockBadges.filter(badge => !badge.earned), []);

  const stats = useMemo(() => ({
    totalRequests: mockRequests.length,
    completedRequests: mockRequests.filter(r => r.status === 'completed').length,
    averageRating: 4.2,
    totalFeedback: submittedFeedback.length + 15 // Simulated existing feedback
  }), [submittedFeedback.length]);

  return (
    <section id="feedback" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Feedback & Recognition
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Share your experience, help improve services, and earn recognition for your civic engagement
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 text-center">
            <FiTarget className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.totalRequests}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Requests</div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 text-center">
            <FiCheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.completedRequests}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl p-6 text-center">
            <FiStar className="w-8 h-8 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.averageRating}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 text-center">
            <FiMessageSquare className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.totalFeedback}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Feedback</div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('feedback')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTab('feedback');
                }
              }}
              className={`px-6 py-2 rounded-md transition-all duration-300 ${
                activeTab === 'feedback'
                  ? 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <FiMessageSquare className="w-4 h-4 inline mr-2" />
              Submit Feedback
            </button>
            <button
              onClick={() => setActiveTab('badges')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTab('badges');
                }
              }}
              className={`px-6 py-2 rounded-md transition-all duration-300 ${
                activeTab === 'badges'
                  ? 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <FiAward className="w-4 h-4 inline mr-2" />
              Badges & Recognition
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'feedback' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            >
              {/* Feedback Form */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Share Your Experience
                </h3>
                
                <div className="space-y-6">
                  {/* Request Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Select Request
                    </label>
                    <select
                      value={selectedRequest}
                      onChange={(e) => setSelectedRequest(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Choose a completed request...</option>
                      {mockRequests.filter(r => r.status === 'completed').map(request => (
                        <option key={request.id} value={request.description}>
                          {request.category} - {request.description}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Rate Your Experience
                    </label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          className={`transition-colors duration-200 ${
                            star <= rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                          }`}
                        >
                          <FiStar className="w-8 h-8 fill-current" />
                        </button>
                      ))}
                      {rating > 0 && (
                        <span className={`ml-3 font-medium ${getRatingColor(rating)}`}>
                          {getRatingText(rating)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Feedback Text */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Feedback
                    </label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={4}
                      placeholder="Tell us about your experience with this service..."
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmitFeedback}
                    disabled={!rating || !feedback.trim() || !selectedRequest}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <FiSend className="w-4 h-4" />
                    <span>Submit Feedback</span>
                  </button>

                  {/* Success Message */}
                  <AnimatePresence>
                    {showSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4"
                      >
                        <div className="flex items-center space-x-2">
                          <FiCheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                          <span className="text-green-700 dark:text-green-400 font-medium">
                            Thank you for your feedback! Your input helps us improve our services.
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Recent Feedback */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Recent Feedback
                </h3>
                
                <div className="space-y-4">
                  {submittedFeedback.slice(0, 3).map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              className={`w-4 h-4 ${
                                i < item.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {item.request}
                      </p>
                      <p className="text-gray-800 dark:text-gray-200">
                        "{item.feedback}"
                      </p>
                    </motion.div>
                  ))}
                  
                  {/* Sample feedback */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`w-4 h-4 ${
                              i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        2 days ago
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      Road Repair - Pothole on Main Street
                    </p>
                    <p className="text-gray-800 dark:text-gray-200">
                      "Great service! The pothole was fixed within 2 days. Very satisfied with the quick response."
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* Earned Badges */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <FiAward className="w-6 h-6 mr-2 text-yellow-500" />
                  Your Badges
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {earnedBadges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6 text-center border-2 border-yellow-200 dark:border-yellow-800"
                    >
                      <div className="text-4xl mb-3">{badge.icon}</div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {badge.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        {badge.description}
                      </p>
                      <div className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
                        Earned on {badge.earnedDate}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Available Badges */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <FiTarget className="w-6 h-6 mr-2 text-blue-500" />
                  Available Badges
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableBadges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center border-2 border-gray-200 dark:border-gray-600"
                    >
                      <div className="text-4xl mb-3 opacity-50">{badge.icon}</div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {badge.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        {badge.description}
                      </p>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Not earned yet
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Progress Stats */}
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                  Your Civic Engagement Progress
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {earnedBadges.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Badges Earned
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                      {stats.totalRequests}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Requests Submitted
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      {stats.totalFeedback}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Feedback Provided
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FeedbackBadges;
