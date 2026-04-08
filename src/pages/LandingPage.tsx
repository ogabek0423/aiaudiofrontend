import { Link } from 'react-router-dom';
import {
  Shield, Play, ArrowRight, Mic2,
  Cpu, CheckCircle2, Waves
} from 'lucide-react';
import { motion } from 'framer-motion';

// Animatsiya sozlamalari
const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#05091a] text-slate-100 selection:bg-purple-500/30 overflow-hidden font-sans">

      {/* 1. KATTA FON EFFEKTLARI (Gradient Glows) - Bu yorqinlik beradi */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-15%] w-[60%] h-[60%] bg-purple-600/20 blur-[150px] rounded-full"></div>
        <div className="absolute top-[30%] right-[-20%] w-[50%] h-[50%] bg-blue-600/15 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-emerald-600/10 blur-[100px] rounded-full"></div>
      </div>

      {/* 2. Navigatsiya satri (Simple Top Bar) */}
      <nav className="relative z-50 py-5 border-b border-slate-800/60 bg-[#05091a]/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <Waves className="text-purple-400 h-7 w-7" />
             <span className="text-xl font-extrabold text-white tracking-tight">Audio<span className="text-purple-400">Enhancer.AI</span></span>
          </div>
          <div className="text-sm text-slate-500 font-medium">Diplom Ishi • TUIT 2026</div>
        </div>
      </nav>

      {/* 3. Hero Section - Markaziy yorqin qism */}
      <header className="relative z-10 pt-28 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Pulsatsiyalanuvchi Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/80 mb-8 backdrop-blur-sm shadow-xl shadow-purple-950/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-400"></span>
              </span>
              <span className="text-xs font-semibold text-purple-200 tracking-wide uppercase">AI-Based Speech Enhancement v1.2 • DeepFilterNet3</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-extrabold mb-7 tracking-tighter text-white leading-[1.05]">
              Audiolaringizni <br />
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-blue-400 bg-clip-text text-transparent">
                Kristaldek Tozalang
              </span>
            </h1>

            <p className="text-slate-300 text-lg md:text-2xl max-w-4xl mx-auto mb-12 leading-relaxed font-normal">
              Sun'iy intellekt endi nutq sifatini oshirish xizmatida. Shamol, mashina va fon shovqinlarini o'chiring. Professional studiya darajasiga bir klikda erishing.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/workspace"
                className="group bg-white text-black px-12 py-5 rounded-full font-extrabold transition-all hover:scale-105 flex items-center gap-3 shadow-2xl shadow-white/10 text-lg"
              >
                Hozir boshlash
                <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <a
                  href="https://www.youtube.com/watch?v=m4vPZST9b6I" // DeepFilterNet demo va tushuntirish videosi
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-12 py-5 rounded-full font-extrabold border border-slate-700 bg-slate-900/60 hover:bg-slate-800/70 transition-all backdrop-blur-md flex items-center gap-3 text-lg text-white"
              >
                <Play size={20} className="fill-current text-purple-400"/> Texnik tahlil (Video)
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 4. Statistika (Bright Stats) */}
      <section className="relative z-10 py-16 border-y border-slate-800/60 bg-[#05091a]/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <StatItem value="99%" label="Shovqin Filtrlanishi" color="text-purple-400"/>
          <StatItem value="&lt; 0.5s" label="Kechikish (Latency)" color="text-blue-400" />
          <StatItem value="48 kHz" label="Audio Chastotasi" color="text-emerald-400" />
          <StatItem value="100dB" label="Dinamik diapazon" color="text-fuchsia-400" />
        </div>
      </section>

      {/* 5. Features Grid - Glow Effektli Kartalar */}
      <section className="relative z-10 py-28 px-4 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 tracking-tight">Nima uchun bizning platforma?</h2>
          <p className="text-slate-400 text-lg">AI va signal qayta ishlash metodikasining uyg'unlashuvi.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Shield className="text-purple-300" />}
            title="Intellektual Filtr"
            desc="DeepFilterNet3 algoritmi shamol, mashina va boshqa doimiy fon shovqinlarini aqlli ravishda o'chiradi."
            borderColor="hover:border-purple-500/40"
            glowColor="shadow-purple-900/20"
          />
          <FeatureCard
            icon={<Mic2 className="text-blue-300" />}
            title="VAD Texnologiyasi"
            desc="Voice Activity Detection nutq bor qismlarni aniqlaydi va keraksiz sukunatni qisqartiradi."
            borderColor="hover:border-blue-500/40"
            glowColor="shadow-blue-900/20"
          />
          <FeatureCard
            icon={<Cpu className="text-emerald-300" />}
            title="Yuqori Unumdorlik"
            desc="PyTorch, FastAPI va Docker arxitekturasi tufayli audio bir necha soniya ichida qayta ishlanadi."
            borderColor="hover:border-emerald-500/40"
            glowColor="shadow-emerald-900/20"
          />
        </div>
      </section>

      {/* 6. "Qanday ishlaydi" bloki - NEW & VISUAL */}
      <section className="relative z-10 py-28 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent border-t border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={sectionVariants}
              className="flex-1 text-left"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight tracking-tight">
                Qayta ishlash qanday <br /> amalga oshiriladi?
              </h2>
              <ul className="space-y-7">
                <ProcessStep number="1" title="Audio Analiz" desc="Tizim kirish signallarini 48kHz chastotada spektral tahlil qiladi." color="purple" />
                <ProcessStep number="2" title="AI Filtr" desc="Neyron tarmoq shovqin spektrini nutqdan ajratadi va filtrlaydi." color="blue" />
                <ProcessStep number="3" title="Sifat Nazorati" desc="Natija tozalangan WAV formatida saqlanib, foydalanuvchiga taqdim etiladi." color="emerald" />
              </ul>
            </motion.div>
            <div className="flex-1 relative">
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-tr from-purple-500/20 to-blue-500/10 border border-slate-700/50 flex items-center justify-center p-8 overflow-hidden shadow-2xl shadow-purple-900/10">
                <Waves className="w-full h-full text-purple-400/15 absolute animate-pulse" />

                {/* Visual AI Card */}
                <div className="relative z-10 bg-slate-950/80 p-8 rounded-2xl border border-slate-700/80 shadow-2xl backdrop-blur-sm min-w-[300px]">
                   <div className="flex gap-2.5 mb-5 border-b border-slate-800 pb-4">
                      <div className="w-3.5 h-3.5 rounded-full bg-red-400/70 animate-pulse"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-yellow-400/70"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-green-400/70"></div>
                   </div>
                   <div className="space-y-4">
                      <div className="h-3 w-40 bg-purple-500/50 rounded-full animate-pulse"></div>
                      <div className="h-3 w-60 bg-slate-800 rounded-full"></div>
                      <div className="h-3 w-52 bg-slate-800 rounded-full"></div>
                      <div className="h-3 w-44 bg-slate-800 rounded-full"></div>
                      <div className="h-3 w-32 bg-emerald-500/50 rounded-full"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA / Diplom Ishi Tafsilotlari - NEW & BRIGHT */}
      <section className="relative z-10 py-24 px-4 text-center border-t border-slate-800/40 bg-gradient-to-br from-[#05091a] to-purple-950/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={sectionVariants}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 mb-6">
                <CheckCircle2 className="text-emerald-400" size={16} />
                <span className="text-sm font-semibold text-emerald-300">Test sinovlaridan o'tdi</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tightLEADING-tight leading-tight">
              <span className="text-purple-400">Dilyora Babadjanova Diplom loyihasi</span>
            </h2>
            <p className="text-slate-400 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
                Toshkent Axborot Texnologiyalari Universiteti (TUIT). Ushbu platforma AI orqali audio signallarni qayta ishlash metodikasi doirasida yaratildi.
            </p>
            <div className="flex gap-4 justify-center">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 text-xs font-mono">PyTorch</div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 text-xs font-mono">FastAPI</div>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 text-xs font-mono">React/Tailwind</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Footer (Minimal) */}
      <footer className="relative z-10 py-12 px-6 border-t border-slate-800/40 text-center">
        <div className="text-slate-600 text-sm font-medium">
          © 2026 AI Audio Enhancer. Tashkent University of Information Technologies.
        </div>
      </footer>
    </div>
  );
};

// Yordamchi komponentlar

const StatItem = ({ value, label, color }: { value: string, label: string, color: string }) => (
    <div>
        <div className={`text-4xl md:text-5xl font-extrabold mb-2 tracking-tight ${color}`}>{value}</div>
        <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{label}</div>
    </div>
);

const FeatureCard = ({ icon, title, desc, borderColor, glowColor }: { icon: React.ReactNode, title: string, desc: string, borderColor: string, glowColor: string }) => (
  <motion.div
    whileHover={{ y: -8, transition: { duration: 0.2 } }}
    className={`p-9 rounded-3xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md transition-all duration-300 ${borderColor} shadow-2xl ${glowColor}`}
  >
    <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center mb-7 border border-slate-800/80 shadow-inner">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-3.5 text-white tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm font-normal">{desc}</p>
  </motion.div>
);

const ProcessStep = ({ number, title, desc, color }: { number: string, title: string, desc: string, color: string }) => {
    const colorClasses = {
        purple: "bg-purple-600/30 border-purple-500/60 text-purple-300",
        blue: "bg-blue-600/30 border-blue-500/60 text-blue-300",
        emerald: "bg-emerald-600/30 border-emerald-500/60 text-emerald-300",
    }[color] || "bg-slate-800";

    return (
        <li className="flex gap-5">
            <div className={`flex-none w-10 h-10 rounded-full border flex items-center justify-center font-black italic text-xl ${colorClasses}`}>
                {number}
            </div>
            <div>
                <h4 className="text-xl font-bold text-white mb-1.5 tracking-tight">{title}</h4>
                <p className="text-slate-400 text-base leading-relaxed">{desc}</p>
            </div>
        </li>
    );
};

export default LandingPage;