// Mock data for the Citizen Hub application
export const mockRequests = [
  {
    id: 1,
    category: 'Water Supply',
    description: 'Water pipeline leakage in Sector 15',
    urgency: 'high',
    status: 'in-progress',
    progress: 65,
    location: { lat: 28.6139, lng: 77.2090 },
    submittedDate: '2024-01-15',
    estimatedCompletion: '2024-01-20',
    department: 'Water Department',
    citizenName: 'Rajesh Kumar',
    contact: '+91-9876543210'
  },
  {
    id: 2,
    category: 'Road Repair',
    description: 'Pothole on Main Street near Central Park',
    urgency: 'medium',
    status: 'completed',
    progress: 100,
    location: { lat: 28.6140, lng: 77.2091 },
    submittedDate: '2024-01-10',
    completedDate: '2024-01-14',
    department: 'Public Works Department',
    citizenName: 'Priya Sharma',
    contact: '+91-9876543211'
  },
  {
    id: 3,
    category: 'Street Lighting',
    description: 'Non-functional street light near Metro Station',
    urgency: 'high',
    status: 'pending',
    progress: 20,
    location: { lat: 28.6141, lng: 77.2092 },
    submittedDate: '2024-01-16',
    estimatedCompletion: '2024-01-18',
    department: 'Electricity Department',
    citizenName: 'Amit Singh',
    contact: '+91-9876543212'
  },
  {
    id: 4,
    category: 'Waste Management',
    description: 'Garbage collection not happening regularly',
    urgency: 'medium',
    status: 'in-progress',
    progress: 40,
    location: { lat: 28.6142, lng: 77.2093 },
    submittedDate: '2024-01-12',
    estimatedCompletion: '2024-01-19',
    department: 'Municipal Corporation',
    citizenName: 'Sunita Devi',
    contact: '+91-9876543213'
  },
  {
    id: 5,
    category: 'Emergency',
    description: 'Broken manhole cover - safety hazard',
    urgency: 'urgent',
    status: 'in-progress',
    progress: 80,
    location: { lat: 28.6143, lng: 77.2094 },
    submittedDate: '2024-01-17',
    estimatedCompletion: '2024-01-17',
    department: 'Emergency Services',
    citizenName: 'Vikram Patel',
    contact: '+91-9876543214'
  }
];

export const mockBadges = [
  {
    id: 1,
    name: 'Community Champion',
    description: 'Submitted 10+ requests',
    icon: '🏆',
    earned: true,
    earnedDate: '2024-01-10'
  },
  {
    id: 2,
    name: 'Quick Reporter',
    description: 'Reported 5 urgent issues',
    icon: '⚡',
    earned: true,
    earnedDate: '2024-01-12'
  },
  {
    id: 3,
    name: 'Feedback Hero',
    description: 'Provided feedback on 15 requests',
    icon: '💬',
    earned: false,
    earnedDate: null
  },
  {
    id: 4,
    name: 'Local Guardian',
    description: 'Helped resolve 3 community issues',
    icon: '🛡️',
    earned: false,
    earnedDate: null
  }
];

export const mockAlerts = [
  {
    id: 1,
    title: 'Water Supply Maintenance',
    message: 'Scheduled maintenance in Sector 15-20 on Jan 20, 2024',
    type: 'info',
    date: '2024-01-18',
    priority: 'medium'
  },
  {
    id: 2,
    title: 'Road Closure Notice',
    message: 'Main Street will be closed for repair work from Jan 22-25',
    type: 'warning',
    date: '2024-01-19',
    priority: 'high'
  },
  {
    id: 3,
    title: 'New Citizen Services Available',
    message: 'Online birth certificate application now available',
    type: 'success',
    date: '2024-01-17',
    priority: 'low'
  }
];

export const mockDepartments = [
  { id: 1, name: 'Water Department', icon: '💧', color: 'blue' },
  { id: 2, name: 'Electricity Department', icon: '⚡', color: 'yellow' },
  { id: 3, name: 'Public Works Department', icon: '🛠️', color: 'green' },
  { id: 4, name: 'Municipal Corporation', icon: '🏛️', color: 'purple' },
  { id: 5, name: 'Emergency Services', icon: '🚨', color: 'red' },
  { id: 6, name: 'Health Department', icon: '🏥', color: 'pink' },
  { id: 7, name: 'Education Department', icon: '📚', color: 'indigo' },
  { id: 8, name: 'Transport Department', icon: '🚌', color: 'orange' }
];

export const mockPopUpBooths = [
  {
    id: 1,
    name: 'Central Market Help Desk',
    location: 'Central Market, Sector 10',
    timings: '9:00 AM - 6:00 PM',
    services: ['Request Submission', 'Status Check', 'Document Help'],
    contact: '+91-11-23456789',
    coordinates: { lat: 28.6144, lng: 77.2095 }
  },
  {
    id: 2,
    name: 'Metro Station Kiosk',
    location: 'Rajiv Chowk Metro Station',
    timings: '7:00 AM - 10:00 PM',
    services: ['Quick Requests', 'Payment', 'Information'],
    contact: '+91-11-23456790',
    coordinates: { lat: 28.6145, lng: 77.2096 }
  },
  {
    id: 3,
    name: 'Community Center',
    location: 'Sector 15 Community Center',
    timings: '10:00 AM - 4:00 PM',
    services: ['Full Services', 'Training', 'Support'],
    contact: '+91-11-23456791',
    coordinates: { lat: 28.6146, lng: 77.2097 }
  }
];

export const mockEmergencyContacts = [
  { name: 'Police', number: '100', icon: '🚔', color: 'blue' },
  { name: 'Fire', number: '101', icon: '🚒', color: 'red' },
  { name: 'Ambulance', number: '102', icon: '🚑', color: 'green' },
  { name: 'Women Helpline', number: '1091', icon: '👮‍♀️', color: 'pink' },
  { name: 'Child Helpline', number: '1098', icon: '👶', color: 'yellow' },
  { name: 'Disaster Management', number: '108', icon: '🌪️', color: 'orange' }
];

export const mockAwarenessCampaigns = [
  {
    id: 1,
    title: 'Digital India Initiative',
    description: 'Learn about new digital services available for citizens',
    image: '/api/placeholder/300/200',
    startDate: '2024-01-20',
    endDate: '2024-01-30',
    type: 'education'
  },
  {
    id: 2,
    title: 'Swachh Bharat Abhiyan',
    description: 'Join the cleanliness drive in your locality',
    image: '/api/placeholder/300/200',
    startDate: '2024-01-25',
    endDate: '2024-02-05',
    type: 'volunteer'
  },
  {
    id: 3,
    title: 'Water Conservation Week',
    description: 'Tips and techniques for water conservation',
    image: '/api/placeholder/300/200',
    startDate: '2024-02-01',
    endDate: '2024-02-07',
    type: 'awareness'
  }
];

export const mockLanguages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' }
];

export const mockTranslations = {
  en: {
    hero: {
      title: 'One-Stop Citizen Hub',
      subtitle: 'Unified platform for all urban services',
      description: 'Submit requests, track progress, and access all government services in one place',
      cta: 'Submit Request'
    },
    problem: {
      title: 'The Problem',
      description: 'Citizens face fragmented services across multiple departments, leading to confusion, delays, and poor service delivery.'
    },
    solution: {
      title: 'Our Solution',
      description: 'A unified digital platform that connects all urban services, making government accessible, transparent, and efficient.'
    }
  },
  hi: {
    hero: {
      title: 'एक-स्टॉप नागरिक हब',
      subtitle: 'सभी शहरी सेवाओं के लिए एकीकृत मंच',
      description: 'एक स्थान पर अनुरोध जमा करें, प्रगति को ट्रैक करें और सभी सरकारी सेवाओं तक पहुंचें',
      cta: 'अनुरोध जमा करें'
    },
    problem: {
      title: 'समस्या',
      description: 'नागरिकों को कई विभागों में बिखरी सेवाओं का सामना करना पड़ता है, जिससे भ्रम, देरी और खराब सेवा वितरण होता है।'
    },
    solution: {
      title: 'हमारा समाधान',
      description: 'एक एकीकृत डिजिटल मंच जो सभी शहरी सेवाओं को जोड़ता है, सरकार को सुलभ, पारदर्शी और कुशल बनाता है।'
    }
  },
  bn: {
    hero: {
      title: 'ওয়ান-স্টপ সিটিজেন হাব',
      subtitle: 'সব নাগরিক সেবার জন্য একীভূত প্ল্যাটফর্ম',
      description: 'এক জায়গায় অনুরোধ জমা দিন, অগ্রগতি ট্র্যাক করুন এবং সব সরকারি সেবায় অ্যাক্সেস করুন',
      cta: 'অনুরোধ জমা দিন'
    },
    problem: {
      title: 'সমস্যা',
      description: 'নাগরিকরা একাধিক বিভাগে বিচ্ছিন্ন সেবার সম্মুখীন হয়, যার ফলে বিভ্রান্তি, বিলম্ব এবং খারাপ সেবা বিতরণ হয়।'
    },
    solution: {
      title: 'আমাদের সমাধান',
      description: 'একটি একীভূত ডিজিটাল প্ল্যাটফর্ম যা সব নাগরিক সেবাকে সংযুক্ত করে, সরকারকে অ্যাক্সেসযোগ্য, স্বচ্ছ এবং দক্ষ করে তোলে।'
    }
  }
};

