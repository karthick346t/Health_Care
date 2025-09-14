import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';

const MessageBubble = ({ message, index }) => {
  const isBot = message.sender === 'bot';
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`flex items-start space-x-3 mb-6 ${
        isBot ? 'justify-start' : 'justify-end flex-row-reverse space-x-reverse'
      }`}
    >
      {/* Avatar */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${
          isBot 
            ? 'bg-gradient-to-br from-blue-500 to-green-500' 
            : 'bg-gradient-to-br from-gray-400 to-gray-600'
        }`}
      >
        {isBot ? (
          <Bot className="h-5 w-5 text-white" />
        ) : (
          <User className="h-5 w-5 text-white" />
        )}
      </motion.div>

      {/* Message Content */}
      <div className={`max-w-xs sm:max-w-md lg:max-w-lg ${isBot ? 'mr-12' : 'ml-12'}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isBot
              ? 'bg-white border border-gray-100 text-gray-800'
              : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
          }`}
        >
          <p className="text-sm leading-relaxed">{message.text}</p>
        </motion.div>
        
        <p className={`text-xs mt-2 ${
          isBot ? 'text-gray-500' : 'text-gray-400 text-right'
        }`}>
          {formatTime(message.timestamp)}
        </p>
      </div>
    </motion.div>
  );
};

export default MessageBubble;