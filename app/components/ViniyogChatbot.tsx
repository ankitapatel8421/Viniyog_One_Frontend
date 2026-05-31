'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, MicOff, Paperclip, TrendingUp, PieChart, BookOpen, Target, MessageSquare, CreditCard, Building2 } from 'lucide-react';
import Image from 'next/image';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ViniyogChatbot() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Viniyog AI, your AI investment assistant! I can help you with market analysis, portfolio recommendations, learning resources, and much more. What would you like to know?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize speech recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputValue(transcript);
          setIsRecording(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognitionRef.current.onend = () => {
          setIsRecording(false);
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const quickActions = [
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Market Trends', color: 'bg-gradient-to-br from-pink-500 to-purple-500', action: 'comingSoon' },
    { icon: <PieChart className="w-5 h-5" />, label: 'Portfolio Review', color: 'bg-blue-500', action: 'navigate', url: '/portfolio' },
    { icon: <BookOpen className="w-5 h-5" />, label: 'Learn Investing', color: 'bg-green-500', action: 'navigate', url: '/education' },
    { icon: <Target className="w-5 h-5" />, label: 'Set Goals', color: 'bg-orange-500', action: 'comingSoon' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Open Trading Account', color: 'bg-gradient-to-br from-pink-500 to-purple-500', action: 'comingSoon' },
    { icon: <Building2 className="w-5 h-5" />, label: 'Open Bank Account', color: 'bg-gradient-to-br from-pink-500 to-purple-500', action: 'comingSoon' },
  ];

  const handleQuickAction = (item: any) => {
    // Check authentication for all actions
    if (!isAuthenticated) {
      setIsOpen(false);
      router.push('/login');
      return;
    }
    
    if (item.action === 'navigate' && item.url) {
      router.push(item.url);
      setIsOpen(false);
    } else if (item.action === 'comingSoon') {
      toast(`${item.label} - Coming Soon! 🚀`, {
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
        },
      });
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      setIsOpen(false);
      router.push('/login');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    await sendMessage(inputValue);
  };

  const sendMessage = async (text: string) => {
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.message || 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (error) {
        console.error('Error starting speech recognition:', error);
        setIsRecording(false);
      }
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => {
            if (!isAuthenticated) {
              router.push('/login');
              return;
            }
            setIsOpen(true);
          }}
          className="fixed bottom-6 right-6 z-50 group"
          aria-label="Open Viniyog AI Chat"
        >
          <div className="relative">
            {/* Main button */}
            <div className="relative hover:scale-110 transition-transform duration-300">
              <Image
                src="/chatboticon.svg"
                alt="Viniyog AI Chat"
                width={70}
                height={70}
                className="w-[70px] h-[70px] object-cover drop-shadow-2xl"
              />
              {/* Online indicator */}
              <div className="absolute top-1 right-1 w-4 h-4 bg-green-500 rounded-full shadow-lg"></div>
            </div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full md:w-[450px] h-full md:h-[600px] md:max-w-md flex flex-col bg-black md:rounded-3xl shadow-2xl border-0 md:border md:border-gray-700 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Image
                  src="/CompanyLogo.png"
                  alt="Viniyog AI"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Viniyog AI Assistant</h3>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Online & Ready to Help
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-900 p-3 md:p-4 border-b border-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-gray-400" />
              <div className="text-xs text-gray-400">ViniyogOne</div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 md:gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="flex flex-col items-center gap-1.5 md:gap-2 p-2 md:p-3 bg-gray-800 hover:bg-gray-700 rounded-2xl transition-all hover:scale-105"
                >
                  <div className={`${action.color} p-1.5 md:p-2 rounded-xl text-white`}>
                    {action.icon}
                  </div>
                  <span className="text-[10px] md:text-xs text-white text-center leading-tight">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-black">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[80%] rounded-2xl px-3 md:px-4 py-2.5 md:py-3 ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-br-none'
                      : 'bg-gray-800 text-white rounded-bl-none'
                  }`}
                >
                  <p className="text-xs md:text-sm whitespace-pre-wrap">{message.text}</p>
                  <p className="text-[10px] md:text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 rounded-2xl rounded-bl-none px-3 md:px-4 py-2.5 md:py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 md:p-4 bg-gray-900 border-t border-gray-700 safe-bottom">
            <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 md:px-4 py-2.5 md:py-3">
              <button className="text-gray-400 hover:text-white transition-colors hidden md:block">
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about investing..."
                className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-xs md:text-sm"
              />
              <button 
                onClick={handleVoiceInput}
                className={`text-gray-400 hover:text-white transition-colors hidden md:block ${isRecording ? 'text-red-500 animate-pulse' : ''}`}
                title={isRecording ? 'Stop recording' : 'Start voice input'}
              >
                {isRecording ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={handleSend}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full p-2 transition-all hover:scale-110"
                disabled={!inputValue.trim()}
              >
                <Send className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
