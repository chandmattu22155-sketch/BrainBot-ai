import React, { useState } from 'react';
import { Zap, Shield, Image, Brain, Star, ArrowRight, Play, Sparkles, MessageSquare, Code, Lightbulb, CheckCircle, Users, Clock, BarChart3, Menu, X, } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';


function Home() {

        const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
        <Navbar/>
           <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">


            <section className="pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 mb-6">
                            <Sparkles className="w-4 h-4 text-cyan-500" />
                            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Introducing BrainBot AI</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
                                Think Beyond Limits
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                With BrainBot AI
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                            Experience cinematic intelligence — chat, create, and solve complex problems with our most advanced neural engine.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/signup">
                            <button className="px-6 py-3 text-white bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-medium hover:from-cyan-600 hover:to-purple-700 transition shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2">
                                Start Free Trial <ArrowRight className="w-4 h-4" />
                            </button>
                            </Link>

                            <button className="px-6 py-3 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center justify-center gap-2">
                                <Play className="w-4 h-4" /> Watch Demo
                            </button>
                        </div>
                    </div>


                </div>
            </section>
             <div>
         <div className="m-15 max-w-2xl mx-auto hover:scale-105 transition-all duration-800">
            <div className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">BrainBot AI - Online</span>
                    <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full">Active</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    <span className="font-medium">Help! I'm BrainBot.</span> Ask me anything!
                  </p>
                  <div className="bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-950/30 dark:to-purple-950/30 rounded-xl p-3">
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      "Have fun AI help my business? AI automates workflows, generates insights, and enhances creativity. Let me show you how —"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div> 
    </div>

     <div>
        <section id="features" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl  font-bold mb-5 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Cutting-Edge Capabilities
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Powered by state-of-the-art AI technology to deliver unparalleled performance
            </p>
          </div>


          <div className="grid md:grid-cols-3 gap-8 mb-12 ">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl  hover:scale-105 transition-all  duration-500">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Lightning Fast</h3>
              <p className="text-gray-600 dark:text-gray-400">Sub-second responses with advanced AI models</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all  duration-500">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Enterprise Security</h3>
              <p className="text-gray-600 dark:text-gray-400">End-to-end encryption & GDPR compliant</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all  duration-500">
             
              
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Multimodal</h3>
              <p className="text-gray-600 dark:text-gray-400">Text, code, images — unified understanding</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-cyan-500/20 hover:scale-110 transition-all duration-900">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Neural Engine</h3>
                  <p className="text-gray-600 dark:text-gray-300">100B+ parameter model for deep insights</p>
                </div>
              </div>
              <button className="px-6 py-2 text-purple-600 dark:text-purple-400 border border-purple-500/30 rounded-xl hover:bg-purple-500/10 transition">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>

      <section id="testimonials" className="py-16 md:py-24 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4">
              <Star className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-amber-600 dark:text-amber-400">Trusted Worldwide</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Loved by Thousands
            </h2>
            <p className="text-gray-600 dark:text-gray-400">Join 10,000+ teams using BrainBot AI daily</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8  ">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:scale-110 transition-all duration-500">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"BrainBot  transformed how our team works. 10x faster insights."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Sarah Chen</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">CTO at TechFlow</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:scale-110 transition-all duration-500">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"The most intuitive AI platform I've ever used."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  J
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Jérôme Dutifauze</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">AI Researcher</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:scale-110 transition-all duration-500">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"Finally, an AI that understands context perfectly."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">
                  E
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Emily Watson</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Product Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
<div>
  <section className="relative py-16 md:py-24 overflow-hidden bg-slate-50 dark:bg-gray-900 transition-colors duration-500">
    
   
    <div className="absolute inset-0 flex justify-center items-center">
      <div className="w-[500px] h-[500px] bg-blue-500/20 dark:bg-cyan-500/10 blur-[140px] rounded-full" />
    </div>

    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      
      <h2 className="text-3xl md:text-5xl font-black mb-6 text-slate-900 dark:text-white">
        Ready to Transform Your{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500">
          Workflow?
        </span>
      </h2>

      <p className="text-slate-600 dark:text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
        Join thousands of users already experiencing the future of AI-powered productivity.
      </p>

      <Link to="/signup">
        <button className="px-8 py-4 rounded-2xl font-bold text-white dark:text-black bg-blue-600 dark:bg-cyan-400 hover:bg-blue-700 dark:hover:bg-cyan-300 transition-all duration-300 shadow-xl shadow-blue-500/20 dark:shadow-cyan-500/20 hover:scale-105">
          Get Started Now →
        </button>
      </Link>

    </div>
  </section>
</div>


        </div> 

    </div>
  )
}


export default Home;







