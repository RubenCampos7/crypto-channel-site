"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Send, ChevronDown, User, Activity, BarChart2, CheckCircle2 } from "lucide-react";

// FAQ item component
const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 bg-opacity-60 backdrop-blur-lg rounded-3xl p-5 shadow-2xl border border-gray-700 transition hover:scale-105"
    >
      <button
        className={`flex justify-between items-center w-full text-left text-lg md:text-xl font-semibold transition-colors ${
          open ? "text-indigo-400" : "text-gray-200 hover:text-indigo-300"
        }`}
        onClick={() => setOpen(!open)}
      >
        {question}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="inline-block transition-transform"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.span>
      </button>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden mt-3 text-gray-300 text-base md:text-lg leading-relaxed"
      >
        <div dangerouslySetInnerHTML={{ __html: answer }} />
      </motion.div>
    </motion.div>
  );
};

export default function Home() {
  const TELEGRAM_GROUP_URL = "https://t.me/+Gyu-eUvmvM5hNzJk";

  const [years, setYears] = useState(0);
  const [members, setMembers] = useState(0);
  const [signals, setSignals] = useState(0);
  const [free, setFree] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears((prev) => (prev < 2 ? prev + 0.05 : 2));
      setMembers((prev) => (prev < 1500 ? prev + 15 : 1500));
      setSignals((prev) => (prev < 5 ? prev + 0.05 : 5));
      setFree((prev) => (prev < 100 ? prev + 2 : 100));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const results = [
    { title: "Membros Ativos", value: members.toFixed(0), icon: <User className="w-10 h-10 text-blue-400" /> },
    { title: "Sinais Diários", value: signals.toFixed(0), icon: <Activity className="w-10 h-10 text-green-400" /> },
    { title: "Anos de Experiência", value: years.toFixed(1), icon: <BarChart2 className="w-10 h-10 text-yellow-400" /> },
    { title: "100% Gratuito", value: free.toFixed(0), icon: <CheckCircle2 className="w-10 h-10 text-teal-400" /> },
  ];

  const faqs = [
    { question: "O programa é realmente gratuito?", answer: "Sim! Não precisas pagar nada para aceder aos sinais." },
    { question: "Quantos sinais recebo por dia?", answer: "Enviamos em média 4 a 5 sinais diários em horários estratégicos." },
    { question: "Preciso de experiência para começar?", answer: "Não. O programa foi desenvolvido para qualquer pessoa, desde iniciantes até avançados." },
    { question: "Como recebo os sinais?", answer: "Receberás diretamente no nosso canal privado em tempo real." },
    { question: "Porque vocês dão os sinais gratuitamente?", answer: "Eu ganho uma percentagem sempre que os membros lucram com os sinais.<br />Assim, ao ajudá-los a operar com sucesso, todos saem a ganhar!" },
  ];

  // Função scroll suave
  const scrollToFAQ = () => {
    const target = document.getElementById("faq");
    if (!target) return;
    const startPosition = window.scrollY;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - 50;
    const distance = targetPosition - startPosition;
    const duration = 1200;
    let start: number | null = null;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const percent = Math.min(progress / duration, 1);
      window.scrollTo(0, startPosition + distance * percent);
      if (progress < duration) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  };

  return (
    <div className="bg-gray-900 text-white font-sans">
      {/* HERO */}
      <section className="relative h-screen w-full flex items-center justify-center">
        <img src="/imagens/hero.png" alt="Hero background" className="absolute inset-0 w-full h-full object-cover opacity-60 z-0" />
        <div className="relative max-w-6xl mx-auto px-6 text-center md:text-left z-10">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-extrabold text-gray-100 leading-tight tracking-tight flex flex-col gap-2 md:gap-0">
            <span>Sinais de trading profissionais</span>
            <span>no Telegram</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
            Receba sinais estudados por analistas especializados, estruturados de forma clara e fácil de copiar, permitindo tomar decisões informadas rapidamente e operar com confiança.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <a href={TELEGRAM_GROUP_URL} className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-3xl flex items-center gap-3 font-semibold shadow-2xl transform transition hover:scale-105">
              Entrar no grupo <Send className="w-5 h-5" />
            </a>
            <button onClick={scrollToFAQ} className="px-8 py-4 border border-gray-700 rounded-3xl hover:bg-gray-800 flex items-center gap-3 font-semibold transition hover:scale-105">
              Perguntas Frequentes <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* RESULTADOS & COMUNIDADE */}
      <section className="relative py-48 px-6 w-full">
        <img src="/imagens/bg-resultados.png" alt="Background Resultados" className="absolute inset-0 w-full h-full object-cover opacity-20 z-0" />
        <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-center mb-12 text-gray-100 tracking-tight">Resultados & Comunidade</h2>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {results.map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="bg-gray-800 bg-opacity-60 backdrop-blur-lg rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl border border-gray-700">
              <div className="mb-4">{item.icon}</div>
              <div className="text-3xl md:text-5xl font-extrabold text-gray-100 tracking-tight">{item.title === "100% Gratuito" ? `${free.toFixed(0)}%` : `${item.value}+`}</div>
              <div className="text-gray-300 mt-2 text-lg md:text-xl">{item.title === "100% Gratuito" ? "Gratuito" : item.title}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-28 px-6 w-full">
        <img src="/imagens/bg-faq.png" alt="Background FAQ" className="absolute inset-0 w-full h-full object-cover opacity-20 z-0" />
        <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-center mb-12 text-gray-100 tracking-tight">Perguntas Frequentes</h2>
        <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-950 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6 relative flex items-center justify-center">
          <span className="absolute left-1/2 transform -translate-x-1/2">© 2025 Crypto Channel - Todos os direitos reservados.</span>
          <a href="https://www.instagram.com/cryptoanalyserspro/" target="_blank" rel="noopener noreferrer" className="absolute right-0 flex items-center gap-2 hover:text-pink-500 transition-colors font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 2C5.68 4 4 5.68 4 7.75v8.5C4 18.32 5.68 20 7.75 20h8.5c2.07 0 3.75-1.68 3.75-3.75v-8.5C20 5.68 18.32 4 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm4.75-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"/>
            </svg>
            <span>cryptoanalyserspro</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
