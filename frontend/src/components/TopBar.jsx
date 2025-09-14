import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Stethoscope, MoreVertical } from 'lucide-react';

const TopBar = ({ onMenuClick }) => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white shadow-sm border-b border-gray-100 px-4 py-4 flex items-center justify-between"
    >
      <div className="flex items-center space-x-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-2 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg"
          >
            <Stethoscope className="h-6 w-6 text-blue-600" />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">HealthCare Assistant</h1>
            <p className="text-sm text-green-600 flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              Online
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="h-5 w-5 text-gray-600" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TopBar;