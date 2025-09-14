// Mock data for healthcare chatbot
export const mockMessages = [
  {
    id: 1,
    text: "Hello! I'm your Healthcare Assistant. How can I help you today?",
    sender: "bot",
    timestamp: new Date(Date.now() - 300000),
    avatar: "bot"
  },
  {
    id: 2,
    text: "Hi, I've been having headaches lately.",
    sender: "user",
    timestamp: new Date(Date.now() - 240000),
    avatar: "user"
  },
  {
    id: 3,
    text: "I understand you're experiencing headaches. Can you tell me more about when they occur and how severe they are? Remember, I can provide general information, but please consult with a healthcare professional for proper diagnosis.",
    sender: "bot",
    timestamp: new Date(Date.now() - 180000),
    avatar: "bot"
  }
];

export const quickReplies = [
  { id: 1, text: "Book Appointment", icon: "calendar" },
  { id: 2, text: "Check Symptoms", icon: "search" },
  { id: 3, text: "Health Tips", icon: "heart" }
];

export const botResponses = {
  "book appointment": "I can help you find available appointment slots. What type of appointment are you looking for? General consultation, specialist visit, or routine check-up?",
  "check symptoms": "I can provide general information about symptoms. Please describe what you're experiencing, but remember this is not a substitute for professional medical advice.",
  "health tips": "Here are some daily health tips: 1) Stay hydrated (8 glasses of water daily), 2) Get 7-9 hours of sleep, 3) Exercise for 30 minutes daily, 4) Eat a balanced diet with plenty of fruits and vegetables. What specific health area would you like tips about?",
  "default": "Thank you for your message. I'm here to help with general health information, appointment booking, and wellness tips. How can I assist you today?"
};

export const sidebarItems = [
  { id: 1, name: "Home", icon: "home", path: "/" },
  { id: 2, name: "Chatbot", icon: "message-circle", path: "/chat", active: true },
  { id: 3, name: "Appointments", icon: "calendar", path: "/appointments" },
  { id: 4, name: "Profile", icon: "user", path: "/profile" }
];