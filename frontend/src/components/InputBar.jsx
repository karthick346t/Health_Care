import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Calendar, Search, Heart } from 'lucide-react';
import { quickReplies } from '../data/mockData';

const iconMap = {
  calendar: Calendar,
  search: Search,
  heart: Heart
};

const InputBar = ({ onSendMessage, onQuickReply }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleQuickReply = (quickReply) => {
    onQuickReply(quickReply);
  };

  return (
    <div className="bg-white border-t border-gray-100 p-4 space-y-4">
      {/* Quick Reply Buttons */}
      <div className="flex flex-wrap gap-2 justify-center">
        {quickReplies.map((reply, index) => {
          const IconComponent = iconMap[reply.icon];
          return (
            <motion.button
              key={reply.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleQuickReply(reply)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-green-50 text-blue-700 rounded-full text-sm font-medium hover:from-blue-100 hover:to-green-100 transition-all duration-200 shadow-sm"
            >
              <IconComponent className="h-4 w-4" />
              <span>{reply.text}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
          />
        </div>
        
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!message.trim()}
          className={`p-3 rounded-full transition-all duration-200 ${
            message.trim()
              ? 'bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 shadow-lg'
              : 'bg-gray-300'
          }`}
        >
          <Send className={`h-5 w-5 ${message.trim() ? 'text-white' : 'text-gray-500'}`} />
        </motion.button>
      </form>
    </div>
  );
};

export default InputBar;