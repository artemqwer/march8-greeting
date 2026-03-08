"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Wifi, HeartPulse, Zap, Rocket, Crown, Eye, Smile } from "lucide-react";

const compliments = [
  {
    id: 1,
    text: "Ти настільки крута, що навіть мій Wi-Fi ловить краще, коли ти поруч! 📡",
    icon: <Wifi className="w-8 h-8 sm:w-10 sm:h-10 text-blue-300 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" />,
    color: "from-blue-400/20 to-indigo-500/20",
  },
  {
    id: 2,
    text: "Твій сміх — це найкращий антидепресант (і що важливо — без рецепта!) 💊",
    icon: <HeartPulse className="w-8 h-8 sm:w-10 sm:h-10 text-rose-300 drop-shadow-[0_0_10px_rgba(251,113,133,0.5)]" />,
    color: "from-rose-400/20 to-pink-500/20",
  },
  {
    id: 3,
    text: "Якби твою енергію можна було б конвертувати у струм, ти б освітлювала все місто! ⚡",
    icon: <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />,
    color: "from-yellow-400/20 to-amber-500/20",
  },
  {
    id: 4,
    text: "З тобою абсолютно будь-яка нудна фігня перетворюється на драйвову пригоду! �",
    icon: <Rocket className="w-8 h-8 sm:w-10 sm:h-10 text-orange-300 drop-shadow-[0_0_10px_rgba(251,146,60,0.5)]" />,
    color: "from-orange-400/20 to-red-500/20",
  },
  {
    id: 5,
    text: "Кажуть, ідеальних людей не існує... Певно, вони просто з тобою ще не знайомі 😎",
    icon: <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />,
    color: "from-amber-400/20 to-yellow-500/20",
  },
  {
    id: 6,
    text: "Ну і... 😏",
    icon: <Smile className="w-8 h-8 sm:w-10 sm:h-10 text-violet-300 drop-shadow-[0_0_10px_rgba(167,139,250,0.5)]" />,
    color: "from-violet-400/20 to-fuchsia-500/20",
  },
  {
    id: 7,
    text: "Ти самая лучшая женщина на свете, тваиии глаза... 😍",
    icon: <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-300 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />,
    color: "from-emerald-400/20 to-teal-500/20",
  },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOpen = () => {
    setOpened(true);
    triggerConfetti();
  };

  const nextCompliment = () => {
    triggerSmallConfetti();
    setCurrentIndex((prev) => (prev + 1) % compliments.length);
  };

  const triggerSmallConfetti = () => {
    // Дуже легкий та швидкий варіант конфетті для меншого навантаження
    confetti({
      particleCount: 15,
      spread: 40,
      origin: { y: 0.6 },
      colors: ["#ff477e", "#ffffff"],
      disableForReducedMotion: true // Покращена доступність та оптимізація
    });
  };

  // Оптимізована версія великого конфетті
  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#ff0a54", "#ff477e", "#ff7096", "#ffffff"],
      disableForReducedMotion: true
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#ff0a54", "#ff477e", "#ff7096", "#ffffff"],
      disableForReducedMotion: true
    });
  };

  const currentComp = compliments[currentIndex];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-3 sm:p-6 overflow-hidden relative">
      {/* CSS-анімований фон для більшої плавності на мобільних */}
      <div className="bg-shape shape-1" />
      <div className="bg-shape shape-2" />
      <div className="bg-shape shape-3" />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }} // Зменшили час анімації та прибрали blur(20px)
            className="z-10 flex flex-col items-center cursor-pointer group"
            onClick={handleOpen}
          >
            <div className="glass-panel p-8 sm:p-12 rounded-3xl text-center max-w-sm w-full bg-white/10 hover:bg-white/20 transition-all duration-300 flex flex-col items-center justify-center space-y-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="bg-white/20 p-4 rounded-full shadow-inner"
              >
                <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-pink-200 fill-pink-200/50 drop-shadow-[0_0_10px_rgba(255,192,203,0.5)]" />
              </motion.div>
              <div className="space-y-2">
                <h1 className="font-[--font-cursive] text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-pink-100 drop-shadow-sm">
                  Для тебе...
                </h1>
                <p className="text-white/90 font-medium text-xs sm:text-sm tracking-wider uppercase opacity-80">
                  Натисни, щоб відкрити
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 w-full max-w-md flex flex-col items-center justify-center min-h-[60vh] relative pt-6 pb-12"
          >
            <div className="text-center mb-6 w-full px-4">
              <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, type: "spring" }}
                className="font-[--font-cursive] text-4xl sm:text-5xl font-bold text-white mb-4 drop-shadow-[0_3px_10px_rgba(0,0,0,0.15)]"
              >
                З 8 Березня! 🌸
              </motion.h1>
              <h2 className="text-white/80 uppercase tracking-widest text-xs font-semibold mb-3">Натисни картку</h2>
              
              <div className="flex gap-1.5 justify-center mb-2">
                {compliments.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-6 bg-white' : 'w-2 bg-white/40'}`} 
                    />
                ))}
              </div>
            </div>

            <div className="w-full relative cursor-pointer px-4" onClick={nextCompliment}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentComp.id}
                  initial={{ opacity: 0, rotateX: 20, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
                  exit={{ opacity: 0, rotateX: -20, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }} // Швидша і легша анімація перевороту
                  className="w-full"
                >
                  <div
                    className="glass-panel w-full aspect-4/5 max-h-[500px] rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden transition-all duration-300 border border-white/30 bg-white/10 active:scale-95 shadow-md"
                  >
                    <div className={`absolute inset-0 bg-linear-to-br ${currentComp.color} opacity-40 pointer-events-none`} />
                    
                    <motion.div
                      animate={{ y: [-3, 3, -3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="bg-white/20 p-4 sm:p-5 rounded-full z-10 shadow-sm border border-white/40"
                    >
                      {currentComp.icon}
                    </motion.div>
                    
                    <p className="font-[--font-cursive] text-2xl sm:text-4xl text-white z-10 leading-snug font-semibold drop-shadow-md">
                      {currentComp.text}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
