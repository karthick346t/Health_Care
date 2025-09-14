import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/TopBar';
import Sidebar from '../components/Sidebar';
import ChatMessages from '../components/ChatMessages';
import InputBar from '../components/InputBar';
import { mockMessages, botResponses } from '../data/mockData';

const ChatbotPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState(mockMessages);
  const [isTyping, setIsTyping] = useState(false);

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for specific keywords
    if (lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
      return botResponses["book appointment"];
    } else if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('sick')) {
      return botResponses["check symptoms"];
    } else if (lowerMessage.includes('tip') || lowerMessage.includes('health') || lowerMessage.includes('advice')) {
      return botResponses["health tips"];
    } else {
      return botResponses["default"];
    }
  };

  const handleSendMessage = (messageText) => {
    const newUserMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      avatar: 'user'
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(messageText),
        sender: 'bot',
        timestamp: new Date(),
        avatar: 'bot'
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (quickReply) => {
    handleSendMessage(quickReply.text);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex flex-col overflow-hidden"
        >
          <ChatMessages messages={messages} isTyping={isTyping} />
          <InputBar 
            onSendMessage={handleSendMessage}
            onQuickReply={handleQuickReply}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default ChatbotPage;