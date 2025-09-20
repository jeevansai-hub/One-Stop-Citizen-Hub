import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { FiRefreshCw, FiEye, FiEyeOff } from 'react-icons/fi';
import { mockRequests, mockPopUpBooths } from '../data/mockData';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom marker icons
const createCustomIcon = (color, type) => {
  try {
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z" fill="${color}"/>
          <circle cx="12.5" cy="12.5" r="8" fill="white"/>
          <text x="12.5" y="16" text-anchor="middle" font-size="12" fill="${color}">${type}</text>
        </svg>
      `)}`,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });
  } catch (error) {
    console.error('Error creating custom icon:', error);
    // Fallback to default icon
    return new Icon({
      iconUrl: markerIcon,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });
  }
};

const MapUpdater = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  
  return null;
};

const InteractiveMap = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showBooths, setShowBooths] = useState(true);
  const [mapCenter, setMapCenter] = useState([28.6139, 77.2090]);
  const [mapZoom, setMapZoom] = useState(12);

  const categories = ['all', 'Water Supply', 'Road Repair', 'Street Lighting', 'Waste Management', 'Emergency'];
  const statuses = ['all', 'pending', 'in-progress', 'completed'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#22c55e';
      case 'in-progress': return '#3b82f6';
      case 'pending': return '#f59e0b';
      case 'urgent': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✓';
      case 'in-progress': return '⚡';
      case 'pending': return '⏳';
      case 'urgent': return '!';
      default: return '?';
    }
  };

  // Memoize filtered requests for performance
  const filteredRequests = useMemo(() => {
    return mockRequests.filter(request => {
      const categoryMatch = selectedCategory === 'all' || request.category === selectedCategory;
      const statusMatch = selectedStatus === 'all' || request.status === selectedStatus;
      return categoryMatch && statusMatch;
    });
  }, [selectedCategory, selectedStatus]);

  // Memoize callback functions for performance
  const handleFilterChange = useCallback(() => {
    // Simulate map refresh with animation
    setMapCenter([28.6139 + (Math.random() - 0.5) * 0.01, 77.2090 + (Math.random() - 0.5) * 0.01]);
  }, []);

  const handleMarkerClick = useCallback((request) => {
    // Center map on clicked marker
    setMapCenter([request.location.lat, request.location.lng]);
    setMapZoom(15);
  }, []);

  return (
    <section id="map" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Live City Map
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time visualization of all service requests, resolved issues, and help desk locations across the city
          </p>
        </motion.div>

        {/* Map Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8 shadow-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  handleFilterChange();
                }}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  handleFilterChange();
                }}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Toggle Booths */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowBooths(!showBooths)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setShowBooths(!showBooths);
                  }
                }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  showBooths 
                    ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {showBooths ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
                <span className="text-sm font-medium">Help Desks</span>
              </button>
            </div>

            {/* Refresh Button */}
            <button
              onClick={handleFilterChange}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
            >
              <FiRefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="h-96 md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-2xl">
            <>
              {typeof window !== 'undefined' && (
                <MapContainer
                  center={mapCenter}
                  zoom={mapZoom}
                  style={{ height: '100%', width: '100%' }}
                  className="z-0"
                >
              <MapUpdater center={mapCenter} zoom={mapZoom} />
              
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Request Markers */}
              {filteredRequests.map((request) => (
                <Marker
                  key={request.id}
                  position={[request.location.lat, request.location.lng]}
                  icon={createCustomIcon(getStatusColor(request.status), getStatusIcon(request.status))}
                  eventHandlers={{
                    click: () => handleMarkerClick(request)
                  }}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">{getStatusIcon(request.status)}</span>
                        <span className="font-semibold text-gray-900">{request.category}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{request.description}</p>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Status:</span>
                          <span className={`font-medium ${
                            request.status === 'completed' ? 'text-green-600' :
                            request.status === 'in-progress' ? 'text-blue-600' :
                            request.status === 'pending' ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Progress:</span>
                          <span className="font-medium">{request.progress}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Submitted:</span>
                          <span className="font-medium">{request.submittedDate}</span>
                        </div>
                        {request.estimatedCompletion && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">ETA:</span>
                            <span className="font-medium">{request.estimatedCompletion}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Help Desk Markers */}
              {showBooths && mockPopUpBooths.map((booth) => (
                <Marker
                  key={booth.id}
                  position={[booth.coordinates.lat, booth.coordinates.lng]}
                  icon={createCustomIcon('#8b5cf6', '🏢')}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">🏢</span>
                        <span className="font-semibold text-gray-900">{booth.name}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{booth.location}</p>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Timings:</span>
                          <span className="font-medium">{booth.timings}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Contact:</span>
                          <span className="font-medium">{booth.contact}</span>
                        </div>
                        <div className="mt-2">
                          <span className="text-gray-500 text-xs">Services:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {booth.services.map((service, index) => (
                              <span key={index} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-xs">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
            )}
            {typeof window === 'undefined' && (
              <div className="h-full flex items-center justify-center bg-gray-100 dark:bg-gray-700">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Interactive Map
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Map will load when page is ready
                  </p>
                </div>
              </div>
            )}
            </>
          </div>

          {/* Map Legend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg z-10"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Legend</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-gray-700 dark:text-gray-300">Completed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span className="text-gray-700 dark:text-gray-300">In Progress</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                <span className="text-gray-700 dark:text-gray-300">Pending</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <span className="text-gray-700 dark:text-gray-300">Urgent</span>
              </div>
              {showBooths && (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                  <span className="text-gray-700 dark:text-gray-300">Help Desk</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg z-10"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Live Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Total Requests:</span>
                <span className="font-medium text-gray-900 dark:text-white">{filteredRequests.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Completed:</span>
                <span className="font-medium text-green-600">{filteredRequests.filter(r => r.status === 'completed').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">In Progress:</span>
                <span className="font-medium text-blue-600">{filteredRequests.filter(r => r.status === 'in-progress').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700 dark:text-gray-300">Pending:</span>
                <span className="font-medium text-yellow-600">{filteredRequests.filter(r => r.status === 'pending').length}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveMap;
