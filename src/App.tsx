import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  PartyPopper,
  Wind,
  Flame,
  Heart,
  Music,
  Music2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star
} from 'lucide-react';

import photo1 from './assets/1.jpeg';
import photo2 from './assets/2.jpeg';
import photo3 from './assets/3.jpeg';
import photo4 from './assets/4.jpeg';
import photo5 from './assets/5.jpeg';
import { p } from 'motion/react-client';
// --- Types ---
type Step = 'landing' | 'celebration' | 'cake' | 'blow' | 'message' | 'gallery';

// --- Components ---
const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5
];
const FloatingElement = ({ children, delay = 0, duration = 20 }: { children: React.ReactNode; delay?: number; duration?: number; key?: React.Key }) => (
  <motion.div
    initial={{ y: '110vh', opacity: 0 }}
    animate={{
      y: '-20vh',
      opacity: [0, 1, 1, 0],
      x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50, 0]
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "linear"
    }}
    className="absolute bottom-0 pointer-events-none"
    style={{ left: `${Math.random() * 95}%` }}
  >
    {children}
  </motion.div>
);

const Balloon = ({ color, delay }: { color: string; delay: number }) => (
  <FloatingElement delay={delay} duration={12 + Math.random() * 6}>
    <div className="relative">
      <div
        className="w-14 h-18 rounded-full shadow-xl"
        style={{ backgroundColor: color, boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.2), 0 10px 20px ${color}44` }}
      />
      <div className="w-0.5 h-16 bg-white/20 mx-auto -mt-1" />
    </div>
  </FloatingElement>
);

const FloatingHeart = ({ delay }: { delay: number }) => (
  <FloatingElement delay={delay} duration={10 + Math.random() * 5}>
    <Heart size={24} className="text-rose-500/60 fill-rose-500/40" />
  </FloatingElement>
);

const TypingText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const characters = Array.from(text);
  return (
    <motion.span className="inline-block">
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: delay + (i * 0.15),
            ease: "easeIn"
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

const PhotoGallery = () => {

  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % photos.length);
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length);

  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/20 group">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={photos[index]}
          initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: "anticipate" }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white/20 border border-white/20"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white/20 border border-white/20"
      >
        <ChevronRight size={28} />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'bg-white w-8' : 'bg-white/30 w-4'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState<Step>('landing');
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [isCandleLit, setIsCandleLit] = useState(true);
  const [showGalleryFinale, setShowGalleryFinale] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inject Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const triggerFireworks = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  const startSurprise = () => {
    setStep('celebration');
    setIsMusicOn(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    }
    triggerConfetti();
  };

  const nextStep = () => {
    if (step === 'celebration') setStep('cake');
    else if (step === 'cake') setStep('blow');
    else if (step === 'blow') {
      setIsCandleLit(false);
      triggerConfetti();
      setTimeout(() => setStep('message'), 1500);
    }
    else if (step === 'message') {
      setStep('gallery');
      // Trigger fireworks after some time in gallery
      setTimeout(() => {
        triggerFireworks();
        setShowGalleryFinale(true);
      }, 5000);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicOn) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicOn(!isMusicOn);
    }
  };

  const restartJourney = () => {
    setStep('landing');
    setIsCandleLit(true);
    setShowGalleryFinale(false);
  };

  return (
    <div className={`min-h-screen font-sans transition-all duration-1000 flex flex-col items-center justify-center p-6 overflow-hidden relative bg-[#0a0502]`}>

      {/* Immersive Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#3a1510_0%,transparent_60%),radial-gradient(circle_at_10%_80%,#ff4e0044_0%,transparent_50%)] blur-[80px] opacity-60" />

        {/* Floating Stars */}
        {Array.from({ length: 20 }).map((_, i) => (
          <FloatingElement key={i} delay={i * 0.5} duration={15 + Math.random() * 10}>
            <Star size={Math.random() * 12 + 4} className="text-amber-200/40 fill-amber-200/20" />
          </FloatingElement>
        ))}

        {/* Balloons (only after landing) */}
        {step !== 'landing' && (
          <>
            <Balloon color="#ff4e00" delay={0} />
            <Balloon color="#ff9a9e" delay={2} />
            <Balloon color="#f6d365" delay={4} />
            <Balloon color="#a1c4fd" delay={6} />
            <Balloon color="#c2e9fb" delay={8} />
          </>
        )}

        {/* Floating Hearts (after cake is blown) */}
        {(step === 'message' || step === 'gallery') && (
          <>
            <FloatingHeart delay={0} />
            <FloatingHeart delay={1.5} />
            <FloatingHeart delay={3} />
            <FloatingHeart delay={4.5} />
          </>
        )}
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3"
        loop
      />

      {/* Music Toggle */}
      {step !== 'landing' && (
        <button
          onClick={toggleMusic}
          className="fixed top-8 right-8 z-50 p-4 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl hover:bg-white/10 transition-all group"
        >
          {isMusicOn ? (
            <Music className="text-amber-400 group-hover:scale-110 transition-transform" />
          ) : (
            <Music2 className="text-white/40 group-hover:scale-110 transition-transform" />
          )}
        </button>
      )}

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center space-y-12 z-10"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-amber-400/80 uppercase tracking-[0.3em] text-xs font-semibold"
              >
                An Exclusive Experience
              </motion.span>
              <h1 className="text-6xl md:text-8xl font-serif text-white leading-tight">
                A Special <br />
                <span className="italic font-light text-amber-100">Surprise</span>
              </h1>
            </div>
            <button
              onClick={startSurprise}
              className="group relative px-12 py-5 bg-transparent text-white rounded-full font-medium text-lg overflow-hidden transition-all border-2 border-white/20 hover:bg-white/10 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 border border-white/20 rounded-full" />
              <span className="relative flex items-center gap-3 ">
                Begin the Journey <Sparkles size={20} className="animate-pulse" />
              </span>
            </button>
          </motion.div>
        )}

        {step === 'celebration' && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center space-y-10 z-10"
          >
            <div className="relative">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-7xl md:text-9xl font-serif italic text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                Happy 25ᵗʰ Birthday
              </motion.div>
              <div className="flex justify-center gap-6 mt-8">
                <PartyPopper className="text-amber-400" size={32} />
                <Heart className="text-rose-500 fill-rose-500" size={32} />
                <PartyPopper className="text-amber-400" size={32} />
              </div>
            </div>
            <p className="text-xl text-white/60 font-light tracking-wide max-w-md mx-auto">
              After 9,128 days, you are still the most beautiful reason someone can smile.
            </p>
            <button
              onClick={nextStep}
              className="px-10 py-4 bg-white/5 backdrop-blur-md text-white border border-white/10 rounded-full hover:bg-white/10 transition-all"
            >
              Continue ✨
            </button>
          </motion.div>
        )}

        {step === 'cake' && (
          <motion.div
            key="cake"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="text-center space-y-16 z-10"
          >
            <div className="relative w-64 h-64 mx-auto">
              {/* Simple CSS Cake */}
              <div className="absolute bottom-0 w-full h-32 bg-[#2a1a15] rounded-t-2xl border-b-8 border-[#1a0a05] shadow-2xl" />
              <div className="absolute bottom-32 left-6 w-52 h-20 bg-[#3a2a25] rounded-t-2xl" />
              <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-2 h-16 bg-amber-100/80 rounded-full" />
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                  filter: ['blur(0px)', 'blur(2px)', 'blur(0px)']
                }}
                transition={{ repeat: Infinity, duration: 0.6 }}
                className="absolute -top-6 left-1/2 -translate-x-1/2"
              >
                <Flame className="text-orange-500 fill-orange-400" size={48} />
              </motion.div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-white">A Moment for a Wish</h2>
              <p className="text-white/50 font-light">Close your eyes and think of something beautiful.</p>
            </div>
            <button
              onClick={nextStep}
              className="group px-12 py-5 bg-white text-black rounded-full font-semibold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              I'm Ready 🕯️
            </button>
          </motion.div>
        )}

        {step === 'blow' && (
          <motion.div
            key="blow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-16 z-10"
          >
            <div className="relative w-64 h-64 mx-auto">
              <div className="absolute bottom-0 w-full h-32 bg-[#2a1a15] rounded-t-2xl border-b-8 border-[#1a0a05]" />
              <div className="absolute bottom-32 left-6 w-52 h-20 bg-[#3a2a25] rounded-t-2xl" />
              <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-2 h-16 bg-amber-100/80 rounded-full" />
              {isCandleLit && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                  transition={{ repeat: Infinity, duration: 0.4 }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2"
                >
                  <Flame className="text-orange-500 fill-orange-400" size={48} />
                </motion.div>
              )}
              {!isCandleLit && (
                <motion.div
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -50 }}
                  className="absolute -top-10 left-1/2 -translate-x-1/2 text-white/40"
                >
                  <Wind size={40} />
                </motion.div>
              )}
            </div>
            <button
              onClick={nextStep}
              className="flex items-center gap-3 mx-auto px-12 py-5 bg-transparent text-white border-2 border-white/20 rounded-full font-bold text-xl hover:bg-white/5 transition-all"
            >
              <Wind size={28} /> Blow the Candle
            </button>
          </motion.div>
        )}

        {step === 'message' && (
          <motion.div
            key="message"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            className="text-center max-w-xl space-y-10 bg-white/5 backdrop-blur-2xl p-12 rounded-[40px] border border-white/10 shadow-2xl z-10"
          >
            <Heart className="mx-auto text-rose-500 fill-rose-500 animate-pulse" size={56} />
            <div className="space-y-6">
              <h2 className="text-5xl font-serif text-white">
                Happy Birthday, <br />
                <span className="text-amber-400 italic">
                  <TypingText text="Manu❤️" delay={0.5} />
                </span>
              </h2>
              <div className="h-px w-24 bg-amber-400/30 mx-auto" />
              <p className="text-xl text-white/70 leading-relaxed font-light">
                May your day be filled with happiness, <br />
                your year with success, <br />
                and your life with beautiful memories.
              </p>
              <p className="text-lg italic text-amber-200/60 font-medium">
                "तुम चाँद का वो हिस्सा हो जिसमे दाग नहीं है।"
              </p>
            </div>
            <button
              onClick={nextStep}
              className="px-10 py-4 bg-amber-500 text-black rounded-full font-semibold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
            >
              View Our Memories ❤️
            </button>
          </motion.div>
        )}

        {step === 'gallery' && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-12 w-full max-w-5xl z-10"
          >
            <div className="space-y-2">
              <h2 className="text-5xl font-serif text-white">Memories Together</h2>
              <p className="text-white/40 font-light tracking-widest uppercase text-xs">A collection of beautiful moments</p>
            </div>
            <PhotoGallery />
            <AnimatePresence>
              {showGalleryFinale && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-12"
                >
                  <button
                    onClick={restartJourney}
                    className="text-white/30 hover:text-white/60 transition-all font-medium text-sm tracking-widest uppercase border-b border-white/10 pb-1"
                  >
                    Restart the Journey
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Quote */}
      {step !== 'landing' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-10 text-white/20 text-[10px] font-semibold tracking-[0.5em] uppercase"
        >
          Crafted with Love
        </motion.div>
      )}
    </div>
  );
}
