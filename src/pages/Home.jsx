import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Image as ImageIcon,
  Brain,
  Star,
  ArrowRight,
  Play,
  Sparkles,
  BarChart3,
  Clock3,
  Users,
  Lock,
  Bot,
  Terminal,
  Code2,
  Cpu,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 overflow-hidden font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 rounded-full blur-[140px] dark:from-emerald-500/10 dark:via-teal-500/10 dark:to-cyan-500/10" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-300/80 shadow-sm dark:bg-slate-900 dark:border-slate-800 mb-8 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-400 tracking-wide">
                v2.0 Quantum Neural Network Active
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] text-slate-950 dark:text-white"
            >
              Architect the Future with{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Neural Intelligence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-700 dark:text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              BrainBot AI bridges the gap between complex model training and seamless production workflows. 
              Deploy custom LLMs, generate context-aware codebase architectures, and unlock real-time predictive analytics.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
            >
              <Link to="/signup">
                <button className="w-full sm:w-auto px-8 py-4 text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105">
                  Deploy Engine <ArrowRight className="w-5 h-5" />
                </button>
              </Link>

              <button className="w-full sm:w-auto px-8 py-4 text-slate-800 bg-white hover:bg-slate-100 dark:text-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 border border-slate-300 shadow-sm dark:border-slate-800 hover:scale-105">
                <Play className="w-5 h-5 fill-slate-700 text-slate-700 dark:fill-slate-300 dark:text-slate-300" /> View Architecture
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="max-w-4xl mx-auto border border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900/60 rounded-2xl overflow-hidden shadow-xl dark:shadow-emerald-950/20"
            >
              <div className="bg-slate-100 dark:bg-slate-900 px-6 py-4 border-b border-slate-300 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-600 dark:text-slate-500 font-mono ml-2 font-bold">brainbot-terminal v2.0</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-500/10 dark:text-emerald-400 dark:bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-ping" />
                  Cluster Connected
                </div>
              </div>
              
              <div className="p-6 text-left font-mono text-sm space-y-4 bg-slate-50/50 dark:bg-transparent">
                <div className="flex gap-2 text-slate-500">
                  <span>&gt;</span>
                  <p className="text-slate-800 dark:text-slate-300 font-semibold">brainbot init --template=fullstack-nextjs-tailwind</p>
                </div>
                <div className="flex gap-4 items-start bg-white dark:bg-slate-950/80 p-5 rounded-xl border border-slate-200 dark:border-slate-800/60 shadow-sm">
                  <Bot className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-2 text-slate-700 dark:text-slate-400">
                    <p className="text-slate-950 dark:text-slate-200 font-bold font-sans text-base">Structure generated in 42ms:</p>
                    <p className="text-emerald-700 dark:text-emerald-400 font-semibold">✓ 12 Custom Hooks optimized with Redis layer</p>
                    <p className="text-teal-700 dark:text-teal-400 font-semibold">✓ Tailwind configuration updated with dynamic themes</p>
                    <p className="text-slate-500 dark:text-slate-500 font-medium">// Ready to push to main cluster. Run "brainbot deploy".</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Neural Token Speed', val: '450k/s', color: 'text-emerald-600 dark:text-emerald-400' },
              { label: 'Uptime Reliability', val: '99.99%', color: 'text-teal-600 dark:text-teal-400' },
              { label: 'Active Context Window', val: '200k+', color: 'text-cyan-600 dark:text-cyan-400' },
              { label: 'Global Data Nodes', val: '24/7', color: 'text-emerald-600 dark:text-emerald-500' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-slate-50 dark:bg-slate-900/40 rounded-xl p-6 border border-slate-200 dark:border-slate-900 text-center hover:border-slate-400 dark:hover:border-slate-800/80 shadow-sm transition-all duration-300"
              >
                <h3 className={`text-3xl font-black ${stat.color} mb-1 font-mono`}>{stat.val}</h3>
                <p className="text-xs tracking-wide text-slate-600 dark:text-slate-500 font-bold uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 dark:bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInLeft}
              className="space-y-6"
            >
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-400 rounded-lg w-fit text-xs font-bold font-mono">
                COMPILE ON THE FLY
              </div>
              <h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                Designed for Teams Who Code at Hyper-speed
              </h2>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-lg">
                No more context switching. BrainBot integrates seamlessly with git workflows, 
                monitoring pipeline deployments, detecting performance anomalies, and patching breaking changes before they hit production.
              </p>
              <div className="space-y-3 pt-4">
                {['Direct integration with GitHub Actions & Vercel', 'Automated TypeScript strictly typed code blocks', 'Secure key management system encryption'].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-800 dark:text-slate-300 font-medium">
                    <Code2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInRight}
              className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 p-6 rounded-2xl font-mono text-xs shadow-xl"
            >
              <div className="flex items-center gap-2 mb-4 text-slate-500 pb-3 border-b border-slate-200 dark:border-slate-800">
                <Terminal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span className="font-bold">brainbot.config.ts</span>
              </div>
              <pre className="overflow-x-auto text-slate-800 dark:text-slate-300 font-semibold">
{`import { defineConfig } from '@brainbot/core';

export default defineConfig({
  engine: "quantum-v2",
  security: { mode: "zero-trust", encrypt: true },
  analytics: { realTime: true, trackLatency: true },
  hooks: ["onPipelineFailure", "onModelDrift"]
});`}
              </pre>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4 tracking-tight text-slate-950 dark:text-white">
              Next-Gen Infrastructure Suite
            </h2>
            <p className="text-slate-700 dark:text-slate-400 max-w-2xl mx-auto text-base font-medium">
              A comprehensive architecture packed with security protocols and blazing fast speeds.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/50 dark:hover:border-emerald-500/30 shadow-sm transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-950 dark:text-white">Sub-millisecond Latency</h3>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-sm">
                Edge-optimized inference servers stream raw contextual processing pipelines across regional zones in absolute micro-windows.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/50 dark:hover:border-teal-500/30 shadow-sm transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-950 dark:text-white">Enterprise Sandbox Sec</h3>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-sm">
                Zero-Knowledge architecture ensures data layers are encrypted at rest and execution. Your prompts never train consumer vectors.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 dark:hover:border-cyan-500/30 shadow-sm transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6">
                <ImageIcon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-950 dark:text-white">Unified Multimodal Sync</h3>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-sm">
                Cross-analyze source layouts, mock images, vector files, and text commands inside a structural centralized workspace loop.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-slate-950 dark:text-white">Engineered to Build Faster</h2>
            <p className="text-slate-700 dark:text-slate-400 max-w-2xl mx-auto font-medium">Scaling metrics crafted for robust analytical oversight.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Clock3, title: 'Optimized Speed', desc: 'Cut production development loops by up to eighty percent.', color: 'text-emerald-600 dark:text-emerald-400' },
              { icon: BarChart3, title: 'Deep Analytics', desc: 'Process live usage tracking parameters instantly.', color: 'text-teal-600 dark:text-teal-400' },
              { icon: Users, title: 'Team Workspaces', desc: 'Encrypted code editing access for cross-border engineering.', color: 'text-cyan-600 dark:text-cyan-400' },
              { icon: Lock, title: 'Privacy Isolated', desc: 'Isolated sandbox compliance ensuring deep compliance.', color: 'text-emerald-600 dark:text-emerald-500' }
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white dark:bg-slate-900/50 rounded-xl p-6 border border-slate-200 dark:border-slate-900 hover:bg-slate-100 dark:hover:bg-slate-900 shadow-sm transition-all duration-300"
                >
                  <IconComp className={`w-10 h-10 ${item.color} mb-4`} />
                  <h3 className="text-lg font-bold mb-2 text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="text-slate-700 dark:text-slate-400 text-sm leading-relaxed font-medium">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-900/20 border-t border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-3 text-slate-950 dark:text-white">Vouched by Systems Engineers</h2>
            <p className="text-slate-700 dark:text-slate-400 font-medium">Trusted by modern tech pioneers worldwide.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { name: 'Sarah Chen', role: 'VP of Architecture, TechFlow', text: '“BrainBot reduced infrastructure bugs dramatically. The local configurations are insanely accurate.”' },
              { name: 'Marcus Vance', role: 'Principal Dev, CoreSys', text: '“The sub-millisecond response changes everything. It acts less like an assistant and more like a senior peer.”' },
              { name: 'Elena Rostova', role: 'Head of Product, VoxelInc', text: '“Multimodal file handling paired with zero-trust protection solved our privacy concerns completely.”' }
            ].map((t, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/60 flex flex-col justify-between shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, index) => <Star key={index} className="w-4 h-4 fill-emerald-500 text-emerald-500 dark:fill-emerald-400 dark:text-emerald-400" />)}
                </div>
                <p className="text-slate-800 dark:text-slate-300 text-sm italic mb-6 leading-relaxed font-medium">{t.text}</p>
                <div>
                  <h4 className="font-bold text-sm text-slate-950 dark:text-slate-100">{t.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500 font-semibold mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-28 overflow-hidden bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900">
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/10 blur-[140px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white">
              Deploy Your Cluster Now
            </h2>
            <p className="text-slate-700 dark:text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
              Step into high-fidelity AI automation. Run workloads, compile modules, and scale global setups inside a premium execution workspace.
            </p>
            <Link to="/signup">
              <button className="px-8 py-4 rounded-xl font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all duration-300 shadow-xl shadow-emerald-500/20 hover:scale-105 text-base">
                Initialize Free Cluster
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
