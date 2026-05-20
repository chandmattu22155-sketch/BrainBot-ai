import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { FiArrowRight, FiPlay, FiPlus, FiMinus, FiCheckCircle } from "react-icons/fi";
import { Link } from "react-router-dom";

function Pricing() {
  const plans = [
    {
      title: "CORE ACCESS",
      name: "Basic",
      price: "$0",
      period: "/month",
      features: [
        "1,000 API calls/month",
        "Standard neural models",
        "Community support",
      ],
      buttonText: "GET STARTED",
      isPopular: false,
    },
    {
      title: "ADVANCED COMPUTE",
      name: "Pro",
      price: "$49",
      period: "/month",
      features: [
        "50,000 API calls/month",
        "Elite LLM access",
        "Real-time neural analytics",
        "Priority GPU instances",
      ],
      buttonText: "GO PRO",
      isPopular: true,
    },
    {
      title: "CORPORATE CORE",
      name: "Enterprise",
      price: "Custom",
      period: "",
      features: [
        "Unlimited throughput",
        "Private node deployment",
        "Dedicated success team",
        "Custom neural training",
      ],
      buttonText: "CONTACT SALES",
      isPopular: false,
    },
  ];

  const faqs = [
    {
      question: "How secure is my data on BrainBot nodes?",
      answer:
        "We utilize state-of-the-art AES-256 encryption for data at rest and TLS 1.3 for data in transit. Our neural processing units are isolated in secure enclaves to ensure zero-knowledge environments during model execution.",
    },
    {
      question: "Can I upgrade or downgrade my tier anytime?",
      answer:
        "Absolutely. Upgrades take effect immediately with pro-rated billing, while downgrades occur at the end of your current billing cycle to ensure uninterrupted service for your ongoing projects.",
    },
    {
      question: "What does 'Private node deployment' mean?",
      answer:
        "For Enterprise customers, we offer the ability to host our neural models on dedicated physical hardware or within your own private cloud infrastructure, ensuring maximum compliance and data sovereignty.",
    },
    {
      question: "Do you offer discounts for educational institutions?",
      answer:
        "Yes, BrainBot AI supports the neural frontier of academia. Please contact our support team with your institution credentials to apply for the Research & Education grant program.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white transition-colors duration-500">
      
      <Navbar />

    
      <section className="pt-24 pb-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-500 dark:to-pink-500 bg-clip-text text-transparent">
            Choose Your Neural Velocity
          </h1>

          <p className="text-slate-600 dark:text-gray-300 text-lg md:text-xl mt-4">
            Scaling AI intelligence for every mission. From individual
            developers to global enterprises, BrainBot scales with your
            computational needs.
          </p>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col p-8 rounded-3xl transition-all hover:scale-95 duration-700 ${
                plan.isPopular
                  ? "bg-slate-900 dark:bg-[#0F172A] border-2 border-blue-500 dark:border-cyan-500/50 shadow-xl dark:shadow-[0_0_40px_rgba(6,182,212,0.15)] scale-105 z-10"
                  : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-300 dark:hover:border-white/20 shadow-sm dark:shadow-none"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-500 dark:to-blue-600 text-white dark:text-black text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <p className="text-blue-600 dark:text-cyan-400 text-xs font-bold tracking-[3px] uppercase mb-2">
                  {plan.title}
                </p>

                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-black text-cyan-500 dark:text-white ">
                    {plan.price}
                  </span>

                  {plan.price !== "Custom" && (
                    <span className="text-slate-500 dark:text-gray-500 font-medium text-lg">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-slate-600 dark:text-gray-300 group"
                  >
                    <FiCheckCircle
                      className={`mt-1 shrink-0 ${
                        plan.isPopular
                          ? "text-blue-600 dark:text-cyan-400"
                          : "text-slate-400 dark:text-gray-500"
                      }`}
                    />

                    <span className="text-sm leading-tight group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  plan.isPopular
                    ? "bg-blue-600 dark:bg-cyan-500 text-white dark:text-black hover:bg-blue-700 dark:hover:bg-cyan-400 shadow-lg dark:shadow-[0_10px_20px_rgba(6,182,212,0.2)]"
                    : "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
          Neural Node Inquiries
        </h2>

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

      <section className="relative py-24 px-6 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-blue-400/20 dark:bg-blue-600/20 blur-[120px] rounded-full" />

        <div className="relative max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight mb-6">
            Ready to accelerate your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500">
              intelligence?
            </span>
          </h3>

          <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join 10,000+ developers building the future with BrainBot AI. No
            credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link to="/signup">
            <button className="group px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full font-bold hover:bg-blue-600 dark:hover:bg-cyan-400 transition-all duration-300 flex items-center gap-2 shadow-xl shadow-blue-500/10">
              START FREE TRIAL
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            </Link>

            <button className="px-10 py-4 bg-white/50 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-full font-bold hover:bg-slate-100 dark:hover:bg-white/10 transition-all flex items-center gap-2">
              <FiPlay className="text-blue-600 dark:text-cyan-400" />
              BOOK A DEMO
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}


function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`mb-4 transition-all duration-300 rounded-2xl 
      ${
        isOpen
          ? "bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
          : "border border-transparent"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left p-6"
      >
        <span
          className={`text-lg font-semibold transition-colors 
          ${
            isOpen
              ? "text-blue-600 dark:text-cyan-400"
              : "text-slate-900 dark:text-white"
          }`}
        >
          {question}
        </span>

        <div
          className={`p-2 rounded-full transition-all 
          ${
            isOpen
              ? "bg-blue-600 dark:bg-cyan-500 text-white dark:text-black"
              : "bg-slate-200 dark:bg-white/5 text-slate-500 dark:text-gray-400"
          }`}
        >
          {isOpen ? <FiMinus /> : <FiPlus />}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-6 pb-6 text-slate-600 dark:text-gray-400 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default Pricing;


