import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, Shield, Cpu, Brain, Clock3, Globe, 
  MessageSquare, Sliders, ChevronRight, FileCode2, 
  Layers, Terminal, BarChart2, Workflow
} from 'lucide-react';

function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const features = [
    {
      id: 1,
      title: "Context-Aware Core LLMs",
      description: "Understands complex nested queries and technical language naturally, keeping your conversational histories secure and accurate.",
      icon: MessageSquare,
      color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
    },
    {
      id: 2,
      title: "Sub-Millisecond Execution",
      description: "Always operational with ultra-low latency inference nodes distributed globally. Say goodbye to traffic delays or wait cycles.",
      icon: Clock3,
      color: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400"
    },
    {
      id: 3,
      title: "Universal Localization Sync",
      description: "Communicate seamlessly across regional limits. Supports multilingual parsing, structural translations, and custom vocabulary layers.",
      icon: Globe,
      color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400"
    },
    {
      id: 4,
      title: "Neural Session Memory",
      description: "Maintains structured key-value state mappings across conversations to offer hyper-personalized, context-driven outputs.",
      icon: Brain,
      color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
    },
    {
      id: 5,
      title: "Neural Voice Compiler",
      description: "Processes fluid stream voice matrices instantly and responds back via lifelike auditory parameters for accessible, hands-free work.",
      icon: Cpu,
      color: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400"
    },
    {
      id: 6,
      title: "Autonomous Pipeline Actions",
      description: "Automates multi-tier tasks like dynamic scheduling, cron triggers, secure file tracking, and automatic cross-platform updates.",
      icon: Workflow,
      color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400"
    },
    {
      id: 7,
      title: "Structural Document Sandboxing",
      description: "Deep-scans, converts, and summarizes massive datasets from raw PDFs, spread sheets, code blocks, and visual formats safely.",
      icon: FileCode2,
      color: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400"
    },
    {
      id: 8,
      title: "REST & GraphQL Endpoint Sync",
      description: "Exposes secure custom webhooks and hooks to integrate with cloud infrastructure providers, internal APIs, and active servers.",
      icon: Terminal,
      color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400"
    },
    {
      id: 9,
      title: "Real-Time Telemetry Data",
      description: "Gives immediate analytical deep dives into system logs, conversation weights, token drop-offs, and operational bottlenecks.",
      icon: BarChart2,
      color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
    },
    {
      id: 10,
      title: "Zero-Knowledge Infrastructure",
      description: "Enterprise grade end-to-end payload shielding. Your queries are never saved or indexed into external third-party matrix logs.",
      icon: Shield,
      color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
    },
    {
      id: 11,
      title: "Granular Dataset Refinement",
      description: "Fine-tune BrainBot on explicit codebases, corporate logic parameters, or custom structural documentation frameworks.",
      icon: Layers,
      color: "bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400"
    },
    {
      id: 12,
      title: "Adaptive Sentiment Scaling",
      description: "Dynamically senses text urgency, technical blockages, or confusion scales to re-adjust response complexity instantly.",
      icon: Sliders,
      color: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden font-sans">
      <Navbar />

      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-semibold mb-6 tracking-wide"
          >
            <Zap className="w-3.5 h-3.5 animate-pulse" /> Scalable Infrastructure Architecture
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black mb-6 tracking-tight text-slate-950 dark:text-white leading-[1.15]"
          >
            Engineered to Scale Your{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Digital Workflows
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-700 dark:text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Explore a modular suite crafted with robust zero-knowledge storage, rapid pipeline execution parameters, and highly customizable system layers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-500/10 dark:shadow-emerald-500/5 transition-all duration-300 hover:scale-105">
              Initialize Free Node
            </button>
            <button className="border border-slate-300 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-sm">
              Watch Architectural Overview
            </button>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-slate-950 dark:text-white tracking-tight mb-4">
            Advanced Processing Modules
          </h2>
          <p className="text-lg text-slate-700 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Everything you need to automate continuous pipelines, monitor live configurations, and power core data layers.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-900/80 shadow-sm hover:shadow-xl dark:hover:bg-slate-900 transition-all duration-300 overflow-hidden group flex flex-col justify-between"
              >
                <div className="p-8">
                  <div className={`w-12 h-12 ${feature.color} border border-current/10 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-sm font-medium">
                    {feature.description}
                  </p>
                </div>
                <div className="px-8 pb-8 pt-0">
                  <button className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors inline-flex items-center gap-1 group/btn">
                    Read Module Docs 
                    <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-900 py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 text-center">
            {[
              { val: "2.4B+", label: "Tokens Synced" },
              { val: "99.99%", label: "Inference Uptime" },
              { val: "45ms", label: "Average Latency" },
              { val: "Zero", label: "Data Leakage Logs" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-2 bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent font-mono">
                  {stat.val}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-500 font-bold">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 rounded-3xl shadow-xl p-8 md:p-16 backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-950 dark:text-white tracking-tight mb-4">
            Deploy Real-Time Intelligence
          </h2>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-400 mb-10 max-w-xl mx-auto font-medium">
            Join enterprise architecture teams scaling global clusters smoothly inside BrainBot ecosystem loops.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-md transition-all duration-300 hover:scale-105">
              Launch Live Instance
            </button>
            <button className="border border-slate-300 text-slate-800 bg-white hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:bg-slate-950 dark:hover:bg-slate-800 font-bold px-8 py-3.5 rounded-xl transition-all duration-300 hover:scale-105">
              Request Sandbox Access
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Features;
