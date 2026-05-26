

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { FiArrowRight, FiPlay, FiPlus, FiMinus, FiCheckCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Pricing() {
  const plans = [
    {
      title: "SANDBOX TESTER",
      name: "Developer",
      price: "$0",
      period: "/forever",
      description: "Perfect for hacking together side projects and exploring core capabilities.",
      features: [
        "5,000 Free API tokens / month",
        "Access to BrainBot Flash models",
        "Rate limited to 10 RPM (Requests Per Minute)",
        "Community Discord support",
      ],
      buttonText: "LAUNCH SANDBOX",
      isPopular: false,
    },
    {
      title: "HYPERCOMPUTE ACCESS",
      name: "Scale Pro",
      price: "$49",
      period: "/month",
      description: "Built for production apps demanding high throughput and elite model variants.",
      features: [
        "500,000 API tokens / month",
        "Priority access to BrainBot Elite LLM",
        "Real-time token usage analytics",
        "Dedicated hot-swappable GPU instances",
        "0.002ms Ultra-low latency edge routing",
      ],
      buttonText: "UPGRADE TO PRO",
      isPopular: true,
    },
    {
      title: "NEURAL ECOSYSTEM",
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For global operations requiring custom neural training and bulletproof data sovereignty.",
      features: [
        "Uncapped high-volume throughput",
        "Isolated private node deployment",
        "Custom-trained foundational weights",
        "Dedicated 24/7 Solutions Architecture team",
        "SLA guaranteed 99.99% uptime",
      ],
      buttonText: "DEPLOY ENTERPRISE",
      isPopular: false,
    },
  ];

  const faqs = [
    {
      question: "How secure is my data on BrainBot private nodes?",
      answer:
        "We utilize state-of-the-art AES-256 encryption for data at rest and TLS 1.3 for data in transit. For Enterprise deployments, our neural processing units run entirely within isolated hardware enclaves, ensuring a completely zero-knowledge execution environment where your data is never logged or used for training.",
    },
    {
      question: "Can I adjust my token capacity mid-cycle?",
      answer:
        "Absolutely. Upgrades take effect instantly with precise, pro-rated billing applied to your balance. Downgrades or plan transitions are queued for the end of your current billing cycle, ensuring zero service disruption for your active production workloads.",
    },
    {
      question: "What exactly is an 'Isolated private node'?",
      answer:
        "Private node deployment means your instances do not share hardware compute queues with any other users. We instantiate dedicated physical clusters or host our models directly within your VPC (AWS, Google Cloud, or Azure), fulfilling the most stringent compliance, GDPR, and data sovereignty mandates.",
    },
    {
      question: "Do you offer subsidised infrastructure for research?",
      answer:
        "Yes! BrainBot AI actively backs academic frontiers. If you are an academic researcher, student, or non-profit working on open-source AI advancements, contact our grants desk with your institutional credentials to apply for high-tier compute credits.",
    },
  ];

  // Animation variants
  const fadeInVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-500">
      <Navbar />

      <section className="relative pt-36 pb-20 px-6 text-center overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900/60">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-cyan-500/10 rounded-full blur-[130px]" />
        </div>

        <motion.div 
          className="relative max-w-4xl mx-auto z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold tracking-[4px] uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-2 rounded-full">
            PRECISE INFRASTRUCTURE PRICING
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.15] bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent mt-6">
            Choose Your Neural Velocity
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl mt-6 max-w-2xl mx-auto font-medium leading-relaxed">
            Predictable pricing designed for scale. Instantly deploy advanced large language models with dedicated GPU performance matched to your application's request volume.
          </p>
        </motion.div>
      </section>

      <section className="px-6 py-24 bg-slate-50 dark:bg-slate-950/40">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="grid md:grid-cols-3 gap-8 items-stretch"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                variants={fadeInVariant}
                whileHover={{ y: -8, scale: plan.isPopular ? 1.06 : 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
                  plan.isPopular
                    ? "bg-slate-900 dark:bg-slate-900 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/10 z-10 text-white"
                    : "bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900/80 hover:border-teal-500/50 dark:hover:border-teal-500/30 shadow-sm"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg">
                    RECOMMENDED ENGINE
                  </div>
                )}

                <div className="mb-6">
                  <p className={`text-xs font-bold tracking-[3px] uppercase mb-2 ${
                    plan.isPopular ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400"
                  }`}>
                    {plan.title}
                  </p>
                  <h3 className={`text-3xl font-bold tracking-tight ${plan.isPopular ? "text-white" : "text-slate-950 dark:text-white"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-3 leading-relaxed font-medium ${plan.isPopular ? "text-slate-400" : "text-slate-500 dark:text-slate-400"}`}>
                    {plan.description}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1 border-b border-slate-100 dark:border-slate-800/60 pb-6">
                    <span className={`text-5xl font-black tracking-tight ${
                      plan.isPopular ? "text-emerald-400" : "text-slate-900 dark:text-white"
                    }`}>
                      {plan.price}
                    </span>
                    <span className={plan.isPopular ? "text-slate-400 text-sm font-medium" : "text-slate-500 dark:text-slate-500 font-medium text-sm"}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 group ${
                        plan.isPopular ? "text-slate-300" : "text-slate-700 dark:text-slate-400"
                      }`}
                    >
                      <FiCheckCircle
                        className={`mt-1 shrink-0 text-base ${
                          plan.isPopular ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400"
                        }`}
                      />
                      <span className="text-sm font-medium leading-tight">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 hover:opacity-90 shadow-md shadow-emerald-500/10"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700/50"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-black text-center mb-4 tracking-tight text-slate-950 dark:text-white">
            Core Architecture FAQ
          </h2>
          <p className="text-center text-slate-500 dark:text-slate-400 font-medium mb-16 max-w-lg mx-auto text-sm">
            Everything you need to know about our low-latency neural routing nodes, security keys, and cluster deployment.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </section>

      <section className="relative py-28 px-6 overflow-hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900/60">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

        <motion.div 
          className="relative max-w-4xl mx-auto text-center z-10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-4xl md:text-6xl font-black text-slate-950 dark:text-white leading-tight mb-6 tracking-tight">
            Ready to accelerate your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
              intelligence?
            </span>
          </h3>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Join thousands of machine learning engineers and developers spinning up production-grade nodes on BrainBot AI.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link to="/signup">
              <button className="group px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-xl font-bold hover:bg-emerald-600 dark:hover:bg-emerald-500 dark:hover:text-slate-950 hover:text-white transition-all duration-300 flex items-center gap-2 shadow-lg shadow-emerald-500/5">
                START DEVELOPING FREE
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <button className="px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm">
              <FiPlay className="text-emerald-500" />
              REQUEST ARCHITECTURE DEMO
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`transition-all duration-300 rounded-2xl border ${
        isOpen
          ? "bg-white dark:bg-slate-900/50 border-emerald-500/30 dark:border-emerald-500/30 shadow-lg shadow-emerald-500/[0.02]"
          : "bg-white dark:bg-slate-900/10 border-slate-200 dark:border-slate-900/60 hover:border-slate-300 dark:hover:border-slate-800"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left p-6 gap-4"
      >
        <span
          className={`text-base md:text-lg font-bold transition-colors duration-300 ${
            isOpen ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-white"
          }`}
        >
          {question}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className={`p-2 rounded-xl shrink-0 ${
            isOpen
              ? "bg-emerald-500 text-slate-950"
              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
          }`}
        >
          {isOpen ? <FiMinus /> : <FiPlus />}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-sm">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Pricing;
