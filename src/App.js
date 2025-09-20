import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary';
import PerformanceMonitor from './components/PerformanceMonitor';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import SolutionOverview from './components/SolutionOverview';
import CoreFeatures from './components/CoreFeatures';
import StandoutFeatures from './components/StandoutFeatures';
import ExtendedFeatures from './components/ExtendedFeatures';
import InteractiveMap from './components/InteractiveMap';
import FeedbackBadges from './components/FeedbackBadges';
import ContactHelpDesk from './components/ContactHelpDesk';
import Footer from './components/Footer';
import RequestModal from './components/RequestModal';
import { mockTranslations, mockLanguages } from './data/mockData';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [translations, setTranslations] = useState(mockTranslations.en);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Update translations when language changes
  useEffect(() => {
    setTranslations(mockTranslations[currentLanguage] || mockTranslations.en);
  }, [currentLanguage]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
  };

  const handleSubmitRequest = () => {
    setShowRequestModal(true);
  };

  const closeRequestModal = () => {
    setShowRequestModal(false);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Header 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          languages={mockLanguages}
          onSubmitRequest={handleSubmitRequest}
        />
        
        <main className="relative">
          <Hero 
            translations={translations}
            onSubmitRequest={handleSubmitRequest}
          />
          
          <ProblemStatement translations={translations} />
          
          <SolutionOverview translations={translations} />
          
          <CoreFeatures />
          
          <StandoutFeatures />
          
          <ExtendedFeatures />
          
          <InteractiveMap />
          
          <FeedbackBadges />
          
          <ContactHelpDesk />
        </main>
        
        <Footer 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          languages={mockLanguages}
        />

        <AnimatePresence>
          {showRequestModal && (
            <RequestModal 
              onClose={closeRequestModal}
              translations={translations}
            />
          )}
        </AnimatePresence>
        
        <PerformanceMonitor />
      </div>
    </ErrorBoundary>
  );
}

export default App;
