// import { useState, useEffect, useRef } from 'react';

// function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       text: "Hi! 👋 Welcome to our marketplace! How can I help you today?",
//       sender: 'bot',
//       timestamp: new Date()
//     }
//   ]);
//   const [inputMessage, setInputMessage] = useState('');
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);

//   // Quick action buttons
//   const quickActions = [
//     { id: 1, text: "Track my order", icon: "📦", action: "track_order" },
//     { id: 2, text: "Browse products", icon: "🛍️", action: "browse_products" },
//     { id: 3, text: "Payment help", icon: "💳", action: "payment_help" },
//     { id: 4, text: "Return policy", icon: "🔄", action: "return_policy" },
//   ];

//   // FAQs
//   const faqs = [
//     { question: "How do I track my order?", answer: "You can track your order by going to 'My Orders' in your profile. Each order has a tracking number and status." },
//     { question: "What payment methods do you accept?", answer: "We accept Cash on Delivery (COD), Credit/Debit Cards, UPI, Net Banking, and popular digital wallets." },
//     { question: "How long does delivery take?", answer: "Standard delivery takes 3-5 business days. Express delivery is available for 1-2 business days in select areas." },
//     { question: "What is your return policy?", answer: "You can return products within 7 days of delivery if they are unused and in original packaging. Refunds are processed within 5-7 business days." },
//     { question: "How do I become a seller?", answer: "Click on 'Register' and select 'Seller' as your role. After verification, you can start listing products!" },
//     { question: "Do you offer international shipping?", answer: "Currently, we only deliver within India. International shipping will be available soon!" },
//   ];

//   // Product categories for suggestions
//   const categories = [
//     "Electronics", "Fashion", "Home & Kitchen", "Books", 
//     "Sports", "Beauty", "Toys", "Groceries"
//   ];

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const addMessage = (text, sender = 'user') => {
//     const newMessage = {
//       id: messages.length + 1,
//       text,
//       sender,
//       timestamp: new Date()
//     };
//     setMessages(prev => [...prev, newMessage]);
//   };

//   const handleBotResponse = (userMessage) => {
//     setIsTyping(true);

//     setTimeout(() => {
//       const lowerMessage = userMessage.toLowerCase();
//       let response = "";

//       // Greeting responses
//       if (lowerMessage.match(/^(hi|hello|hey|hola)/)) {
//         response = "Hello! 😊 How can I assist you today? You can ask me about orders, products, payments, or returns!";
//       }
      
//       // Order tracking
//       else if (lowerMessage.includes('track') || lowerMessage.includes('order status')) {
//         response = "To track your order:\n\n1. Go to 'My Orders' in your profile\n2. Click on the order you want to track\n3. You'll see the current status and expected delivery date\n\nWould you like me to take you there?";
//       }
      
//       // Product search
//       else if (lowerMessage.includes('product') || lowerMessage.includes('buy') || lowerMessage.includes('search')) {
//         response = `I can help you find products! We have:\n\n${categories.map(cat => `• ${cat}`).join('\n')}\n\nWhich category interests you? Or visit our Products page to browse!`;
//       }
      
//       // Payment help
//       else if (lowerMessage.includes('payment') || lowerMessage.includes('pay') || lowerMessage.includes('cod')) {
//         response = "We accept multiple payment methods:\n\n✅ Cash on Delivery (COD)\n✅ Credit/Debit Cards\n✅ UPI (Google Pay, PhonePe, etc.)\n✅ Net Banking\n✅ Digital Wallets\n\nAll payments are secure and encrypted!";
//       }
      
//       // Shipping/Delivery
//       else if (lowerMessage.includes('ship') || lowerMessage.includes('deliver') || lowerMessage.includes('how long')) {
//         response = "📦 Delivery Information:\n\n• Standard Delivery: 3-5 business days\n• Express Delivery: 1-2 business days (select areas)\n• Free shipping on orders above ₹500\n\nYou'll receive tracking details via email and SMS!";
//       }
      
//       // Returns/Refunds
//       else if (lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('exchange')) {
//         response = "🔄 Return Policy:\n\n• 7-day return window from delivery\n• Product must be unused and in original packaging\n• Refunds processed in 5-7 business days\n• Free return pickup available\n\nNeed to return something? Go to 'My Orders' and select the item!";
//       }
      
//       // Seller information
//       else if (lowerMessage.includes('sell') || lowerMessage.includes('become seller') || lowerMessage.includes('vendor')) {
//         response = "💼 Become a Seller:\n\n1. Register with 'Seller' role\n2. Complete verification process\n3. List your products\n4. Start selling!\n\nLow commission rates and easy dashboard to manage your store!";
//       }
      
//       // Contact/Support
//       else if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('help')) {
//         response = "📞 Contact Our Support Team:\n\n• Email: support@marketplace.com\n• Phone: 1800-123-4567\n• Hours: 9 AM - 9 PM (Mon-Sat)\n\nOr continue chatting with me - I'm here 24/7!";
//       }
      
//       // Cancel order
//       else if (lowerMessage.includes('cancel')) {
//         response = "To cancel an order:\n\n1. Go to 'My Orders'\n2. Find your order\n3. Click 'Cancel Order' (available if not shipped)\n\nOrders can be cancelled within 24 hours of placement. Already shipped? You can return after delivery!";
//       }
      
//       // Account issues
//       else if (lowerMessage.includes('account') || lowerMessage.includes('login') || lowerMessage.includes('password')) {
//         response = "🔐 Account Help:\n\n• Forgot Password? Use 'Forgot Password' on login page\n• Can't login? Check your email and password\n• Update profile: Go to 'My Profile'\n\nNeed to reset your password?";
//       }
      
//       // Thank you
//       else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
//         response = "You're welcome! 😊 Is there anything else I can help you with?";
//       }
      
//       // Goodbye
//       else if (lowerMessage.match(/^(bye|goodbye|see you)/)) {
//         response = "Goodbye! 👋 Have a great day! Feel free to chat anytime you need help. Happy shopping! 🛍️";
//       }
      
//       // Default response
//       else {
//         response = "I'm here to help! You can ask me about:\n\n📦 Order tracking\n🛍️ Product browsing\n💳 Payments\n🔄 Returns & refunds\n💼 Becoming a seller\n📞 Contact support\n\nWhat would you like to know?";
//       }

//       setIsTyping(false);
//       addMessage(response, 'bot');
//     }, 1000); // Simulate typing delay
//   };

//   const handleSendMessage = (e) => {
//     e.preventDefault();
    
//     if (inputMessage.trim() === '') return;

//     // Add user message
//     addMessage(inputMessage, 'user');
    
//     // Clear input
//     setInputMessage('');

//     // Get bot response
//     handleBotResponse(inputMessage);
//   };

//   const handleQuickAction = (action) => {
//     let message = "";
    
//     switch(action) {
//       case 'track_order':
//         message = "I want to track my order";
//         break;
//       case 'browse_products':
//         message = "Show me products";
//         break;
//       case 'payment_help':
//         message = "I need help with payment";
//         break;
//       case 'return_policy':
//         message = "What is your return policy?";
//         break;
//       default:
//         message = "Help me";
//     }

//     addMessage(message, 'user');
//     handleBotResponse(message);
//   };

//   return (
//     <>
//       {/* Chat Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center"
//       >
//         {isOpen ? (
//           <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         ) : (
//           <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//           </svg>
//         )}
//       </button>

//       {/* Chat Window */}
//       {isOpen && (
//         <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-gray-900 rounded-lg shadow-2xl flex flex-col border border-gray-700">
          
//           {/* Header */}
//           <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-t-lg">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
//                   <span className="text-2xl">🤖</span>
//                 </div>
//                 <div>
//                   <h3 className="text-white font-semibold">Customer Support</h3>
//                   <p className="text-white/80 text-xs">We're here to help!</p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsOpen(false)}
//                 className="text-white/80 hover:text-white"
//               >
//                 <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>
//           </div>

//           {/* Messages */}
//           <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-800">
//             {messages.map((message) => (
//               <div
//                 key={message.id}
//                 className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
//               >
//                 <div
//                   className={`max-w-[80%] rounded-lg p-3 ${
//                     message.sender === 'user'
//                       ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
//                       : 'bg-gray-700 text-white'
//                   }`}
//                 >
//                   <p className="text-sm whitespace-pre-line">{message.text}</p>
//                   <span className="text-xs opacity-60 mt-1 block">
//                     {message.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
//                   </span>
//                 </div>
//               </div>
//             ))}

//             {/* Typing Indicator */}
//             {isTyping && (
//               <div className="flex justify-start">
//                 <div className="bg-gray-700 rounded-lg p-3">
//                   <div className="flex gap-1">
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
//                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div ref={messagesEndRef} />
//           </div>

//           {/* Quick Actions */}
//           {messages.length <= 2 && (
//             <div className="p-3 bg-gray-800 border-t border-gray-700">
//               <p className="text-gray-400 text-xs mb-2">Quick actions:</p>
//               <div className="grid grid-cols-2 gap-2">
//                 {quickActions.map((action) => (
//                   <button
//                     key={action.id}
//                     onClick={() => handleQuickAction(action.action)}
//                     className="bg-gray-700 hover:bg-gray-600 text-white text-xs p-2 rounded flex items-center gap-2 transition-colors"
//                   >
//                     <span>{action.icon}</span>
//                     <span>{action.text}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Input */}
//           <form onSubmit={handleSendMessage} className="p-4 bg-gray-900 border-t border-gray-700 rounded-b-lg">
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 value={inputMessage}
//                 onChange={(e) => setInputMessage(e.target.value)}
//                 placeholder="Type your message..."
//                 className="flex-1 bg-gray-800 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-700"
//               />
//               <button
//                 type="submit"
//                 className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-lg hover:shadow-lg transition-all"
//               >
//                 <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//                 </svg>
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </>
//   );
// }

// export default Chatbot;


import { useState, useEffect, useRef } from 'react';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! 👋 Welcome to **Online Market**! How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Company information - UPDATE THESE WITH YOUR ACTUAL PATHS
  const companyInfo = {
    name: "Online Market",
    logoUrl: "/src/assets/company.png", // Change to your logo path
    logoAlt: "ShopSphere Logo",
    faviconUrl: "/src/assets/company.png", // Optional: for chat button
    color: {
      primary: "#8B5CF6",
      secondary: "#EC4899",
      gradient: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
    }
  };

  // Quick action buttons
  const quickActions = [
    { id: 1, text: "Track", icon: "📦", action: "track_order", color: "bg-purple-500" },
    { id: 2, text: "Browse", icon: "🛒", action: "browse_products", color: "bg-pink-500" },
    { id: 3, text: "Pay", icon: "💳", action: "payment_help", color: "bg-blue-500" },
    { id: 4, text: "Return", icon: "🔄", action: "return_policy", color: "bg-green-500" },
  ];

  // FAQ suggestions
  const faqSuggestions = [
    "Track order?",
    "Delivery time?",
    "Payment options?",
    "Return policy?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text, sender = 'user') => {
    const newMessage = {
      id: messages.length + 1,
      text,
      sender,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleBotResponse = (userMessage) => {
    setIsTyping(true);

    setTimeout(() => {
      const lowerMessage = userMessage.toLowerCase();
      let response = "";

      if (lowerMessage.match(/^(hi|hello|hey)/)) {
        response = `Hello! 😊 Welcome to **${companyInfo.name}**. How can I assist you today?`;
      }
      else if (lowerMessage.includes('track')) {
        response = "📦 **Track Order:**\nGo to 'My Orders' for real-time tracking. Need help finding it?";
      }
      else if (lowerMessage.includes('product') || lowerMessage.includes('buy')) {
        response = "🛍️ **Products:**\nWe have Electronics, Fashion, Home, Beauty & more. What are you looking for?";
      }
      else if (lowerMessage.includes('payment')) {
        response = "💳 **Payments:**\nCOD, Cards, UPI & Wallets accepted. All secure & encrypted!";
      }
      else if (lowerMessage.includes('delivery')) {
        response = "🚚 **Delivery:**\n• Standard: 3-5 days\n• Express: 1-2 days\n• Free shipping on ₹500+";
      }
      else if (lowerMessage.includes('return')) {
        response = "🔄 **Returns:**\n7-day window, free pickup, instant refunds. Start from 'My Orders'.";
      }
      else if (lowerMessage.includes('thank')) {
        response = "You're welcome! 😊 Anything else I can help with?";
      }
      else if (lowerMessage.match(/^(bye|goodbye)/)) {
        response = "Goodbye! 👋 Happy shopping at ShopSphere! 🛍️";
      }
      else {
        response = `I'm here to help! 🤖\n\nAsk me about:\n• 📦 Orders\n• 🛍️ Products\n• 💳 Payments\n• 🔄 Returns`;
      }

      setIsTyping(false);
      addMessage(response, 'bot');
    }, 800);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (inputMessage.trim() === '') return;

    addMessage(inputMessage, 'user');
    setInputMessage('');
    handleBotResponse(inputMessage);
  };

  const handleQuickAction = (action) => {
    const actions = {
      'track_order': "Track my order",
      'browse_products': "Browse products",
      'payment_help': "Payment options",
      'return_policy': "Return policy"
    };

    addMessage(actions[action], 'user');
    handleBotResponse(actions[action]);
  };

  const handleFAQClick = (question) => {
    addMessage(question, 'user');
    handleBotResponse(question);
  };

  return (
    <>
      {/* Compact Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        style={{ background: companyInfo.color.gradient }}
      >
        <div className="relative">
          {/* Logo on button - use image if available, otherwise fallback */}
          {companyInfo.faviconUrl ? (
            <img 
              src={companyInfo.faviconUrl} 
              alt={companyInfo.logoAlt}
              className="h-6 w-6 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          {/* Fallback emoji if image fails */}
          <span className={`${companyInfo.faviconUrl ? 'hidden' : 'block'} text-lg`}>💬</span>
          
          {/* Online indicator */}
          <div className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-green-400 rounded-full border-2 border-gray-900"></div>
        </div>
        
        {/* Tooltip */}
        <div className="absolute -top-10 right-1/2 translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat Support
        </div>
      </button>

      {/* Compact Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 z-50 w-80 h-[500px] bg-gray-900 rounded-xl shadow-2xl flex flex-col border border-gray-800 overflow-hidden">
          
          {/* Compact Header */}
          <div className="p-3 rounded-t-xl" style={{ background: companyInfo.color.gradient }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Logo Container */}
                <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center overflow-hidden">
                  {companyInfo.logoUrl ? (
                    <img 
                      src={companyInfo.logoUrl} 
                      alt={companyInfo.logoAlt}
                      className="h-full w-full object-contain p-1"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                  ) : null}
                  {/* Fallback if image fails to load */}
                  <span className={`${companyInfo.logoUrl ? 'hidden' : 'block'} text-lg`}>🛍️</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">{companyInfo.name}</h3>
                  <p className="text-white/80 text-xs">AI Assistant • Online</p>
                </div>
              </div>
              
              <button
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Container - Compact */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-900">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-2.5 ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm'
                      : 'bg-gray-800 text-white text-sm border border-gray-700'
                  }`}
                >
                  {/* Bot messages with company branding */}
                  {message.sender === 'bot' && (
                    <div className="flex items-center gap-1 mb-1">
                      {companyInfo.logoUrl ? (
                        <img 
                          src={companyInfo.logoUrl} 
                          alt={companyInfo.logoAlt}
                          className="h-3 w-3 object-contain"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : null}
                      <span className="text-xs text-gray-400">{companyInfo.name} Assistant</span>
                    </div>
                  )}
                  <p className="whitespace-pre-line leading-tight">{message.text}</p>
                  <span className="text-xs opacity-60 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {/* Compact Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 rounded-lg p-2.5 border border-gray-700">
                  <div className="flex items-center gap-2">
                    {companyInfo.logoUrl && (
                      <img 
                        src={companyInfo.logoUrl} 
                        alt={companyInfo.logoAlt}
                        className="h-3 w-3 object-contain"
                      />
                    )}
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    <span className="text-xs text-gray-400">Typing...</span>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Suggestions - Compact */}
            {messages.length <= 3 && (
              <div className="mt-2">
                <p className="text-gray-400 text-xs mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-1.5">
                  {faqSuggestions.map((faq, index) => (
                    <button
                      key={index}
                      onClick={() => handleFAQClick(faq)}
                      className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-2 py-1 rounded border border-gray-700 transition-colors"
                    >
                      {faq}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions - Compact */}
          <div className="p-2 bg-gray-800 border-t border-gray-700">
            <div className="grid grid-cols-4 gap-1">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.action)}
                  className={`${action.color} hover:opacity-90 text-white text-xs p-2 rounded-lg flex flex-col items-center gap-1 transition-all`}
                >
                  <span className="text-sm">{action.icon}</span>
                  <span>{action.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Compact Input Area */}
          <form onSubmit={handleSendMessage} className="p-2 bg-gray-900 border-t border-gray-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={`Ask ${companyInfo.name}...`}
                className="flex-1 bg-gray-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 border border-gray-700"
              />
              <button
                type="submit"
                className="h-10 w-10 rounded-lg flex items-center justify-center"
                style={{ background: companyInfo.color.gradient }}
              >
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default Chatbot;