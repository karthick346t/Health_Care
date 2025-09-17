import React from 'react';
import { motion } from 'framer-motion';
import { Home, MessageCircle, Calendar, User, Stethoscope } from 'lucide-react';
import { sidebarItems } from '../data/mockData';

const iconMap = {
  home: Home,
  'message-circle': MessageCircle,
  calendar: Calendar,
  user: User
};

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Container - Always visible on desktop */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-full bg-white shadow-lg">
            <div className="p-6">
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-8">
                <div className="p-2 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg">
                  <Stethoscope className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">HealthCare</h2>
                  <p className="text-sm text-gray-500">Assistant</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {sidebarItems.map((item, index) => {
                  const IconComponent = iconMap[item.icon];
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <button
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                          item.active
                            ? 'bg-gradient-to-r from-blue-50 to-green-50 text-blue-700 shadow-sm'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                        <span className="font-medium">{item.name}</span>
                      </button>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Section */}
            <div className="mt-auto p-6">
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">John Doe</p>
                    <p className="text-xs text-gray-500">Patient</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed left-0 top-0 h-full w-70 bg-white shadow-xl z-50 lg:hidden"
      >
        <div className="p-6">
          {/* Mobile Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg">
              <Stethoscope className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">HealthCare</h2>
              <p className="text-sm text-gray-500">Assistant</p>
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="space-y-2">
            {sidebarItems.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      item.active
                        ? 'bg-gradient-to-r from-blue-50 to-green-50 text-blue-700 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                </motion.div>
              );
            })}
          </nav>
        </div>

        {/* Mobile Bottom Section */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">John Doe</p>
                <p className="text-xs text-gray-500">Patient</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
