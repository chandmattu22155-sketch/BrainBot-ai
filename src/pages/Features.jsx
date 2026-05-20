import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Features() {
  const features = [
    {
      id: 1,
      title: "Natural Language Processing",
      description: "Understands and responds to human language naturally, making conversations feel authentic and engaging.",
      icon: "💬",
      color: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400"
    },
    {
      id: 2,
      title: "24/7 Availability",
      description: "Always ready to assist you anytime, anywhere. No waiting times or business hours restrictions.",
      icon: "🕒",
      color: "bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400"
    },
    {
      id: 3,
      title: "Multi-Language Support",
      description: "Communicate in multiple languages including English, Urdu, Arabic, and more.",
      icon: "🌍",
      color: "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400"
    },
    {
      id: 4,
      title: "Smart Memory",
      description: "Remembers past conversations to provide personalized and contextual responses.",
      icon: "🧠",
      color: "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400"
    },
    {
      id: 5,
      title: "Voice Recognition",
      description: "Accepts voice commands and responds with natural speech for hands-free operation.",
      icon: "🎤",
      color: "bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400"
    },
    {
      id: 6,
      title: "Task Automation",
      description: "Automates repetitive tasks like scheduling, reminders, and data entry.",
      icon: "⚡",
      color: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400"
    },
    {
      id: 7,
      title: "File Processing",
      description: "Reads and processes PDFs, Word documents, Excel files, and images.",
      icon: "📄",
      color: "bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400"
    },
    {
      id: 8,
      title: "API Integration",
      description: "Connects seamlessly with your favorite apps and services via REST APIs.",
      icon: "🔌",
      color: "bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400"
    },
    {
      id: 9,
      title: "Real-time Analytics",
      description: "Provides insights and analytics about conversations and user interactions.",
      icon: "📊",
      color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400"
    },
    {
      id: 10,
      title: "Data Security",
      description: "End-to-end encryption and compliance with data protection regulations.",
      icon: "🔒",
      color: "bg-gray-500/10 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400"
    },
    {
      id: 11,
      title: "Custom Training",
      description: "Train BrainBot on your specific domain or industry knowledge.",
      icon: "🎓",
      color: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400"
    },
    {
      id: 12,
      title: "Emotion Detection",
      description: "Detects user emotions and adjusts responses for better user experience.",
      icon: "😊",
      color: "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Navbar />

     
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-24 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight bg-clip-text bg-gradient-to-b from-white to-gray-100">
            BrainBot Features
          </h1>
          <p className="text-lg md:text-xl text-blue-50/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover what makes BrainBot the most intelligent AI assistant designed to streamline your daily workflow.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-indigo-600 font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-xl hover:bg-opacity-95 transition-all duration-200">
              Get Started Free
            </button>
            <button className="border border-white/40 bg-white/10 backdrop-blur-sm px-8 py-3.5 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mb-4">
            Powerful Features for Modern Needs
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to enhance productivity, manage complex tasks, and automate your communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-xl dark:hover:bg-slate-800 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group flex flex-col justify-between"
            >
              <div className="p-8">
                {/* Modern Soft Background Icon Style */}
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
              <div className="px-8 pb-8 pt-0">
                <button className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors inline-flex items-center gap-1">
                  Learn More 
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
        <div className="relative max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">1M+</div>
              <div className="text-xs uppercase tracking-wider text-blue-100/80 font-semibold">Active Users</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">99.9%</div>
              <div className="text-xs uppercase tracking-wider text-blue-100/80 font-semibold">Uptime</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">50+</div>
              <div className="text-xs uppercase tracking-wider text-blue-100/80 font-semibold">Languages</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">24/7</div>
              <div className="text-xs uppercase tracking-wider text-blue-100/80 font-semibold">Support</div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900 transition-colors">
        <div className="max-w-4xl mx-auto text-center bg-white dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/60 rounded-3xl shadow-xl dark:shadow-2xl-dark p-8 md:p-16 backdrop-blur-sm">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mb-4">
            Ready to Experience BrainBot?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto">
            Join thousands of professionals and developers who have transformed their automated workflows.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200">
              Start Free Trial
            </button>
            <button className="border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-8 py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;


