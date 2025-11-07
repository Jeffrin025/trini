import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Volume2, 
  VolumeX, 
  Camera, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Gift,
  Cake,
  PartyPopper,
  Star,
  Music,
  MessageCircle,
  Share2,
  Play,
  Pause,
  Copy,
  Check,
  Moon,
  ChevronDown
} from 'lucide-react';

const FRIEND_NAME = "Trini";
const AUTHOR_NAME = "Jeffrin P";
const FRIEND_IMAGE = "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800";
const SONG_SRC = "../public/BrunoMars.mp3";
const MEMORY_IMAGES = [
  "https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2467506/pexels-photo-2467506.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1183828/pexels-photo-1183828.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1416736/pexels-photo-1416736.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1462636/pexels-photo-1462636.jpeg?auto=compress&cs=tinysrgb&w=600"
];

const MEMORY_CAPTIONS = [
  "That coffee day ☕",
  "Our endless laughs 💫",
  "Dreams we built 🌈",
  "Adventures together 🌸",
  "Sunset memories 🌅",
  "Forever moments 💕"
];

const fullLetter = `Dear ${FRIEND_NAME},

Happy Birthday to the most incredible friend anyone could ask for! 🌸

Today isn't just about celebrating another year of your life—it's about celebrating YOU. The warmth you bring into every room, the way your laughter makes everything better, and how your presence turns ordinary moments into cherished memories.

I'm so grateful for every coffee chat, every late-night conversation, every dream we've shared, and every adventure we've had together. You've been there through the highs and lows, always with that beautiful smile and encouraging word.

You deserve all the love, joy, and magic this world has to offer. May this year bring you closer to your dreams, fill your days with wonder, and remind you just how special you are—not just to me, but to everyone lucky enough to know you.

Thank you for being you. Thank you for your friendship. Thank you for existing in this world and making it brighter.

Here's to you, to us, and to all the memories yet to come! 💖

With all the love in the world,
— ${AUTHOR_NAME} 💕`;

const BIRTHDAY_WISHES = [
  "May your day be as wonderful as you are! ✨",
  "Wishing you endless joy and laughter! 🌈",
  "Here's to another amazing year ahead! 🎉",
  "May all your dreams come true! 💫",
  "You deserve the world and more! 🌟",
  "Cheers to you and your beautiful soul! 💖"
];

const SURPRISE_MESSAGES = [
  "You're amazing! ✨",
  "The world is better with you in it! 💫",
  "Your smile lights up every room! 🌟",
  "You make everything better! 💖",
  "So grateful for your friendship! 🌈"
];

export default function BirthdayCelebration() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolume, setShowVolume] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [revealedText, setRevealedText] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [calmMode, setCalmMode] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [easterEggSequence, setEasterEggSequence] = useState('');
  const [showSparkles, setShowSparkles] = useState(false);
  const [activeWish, setActiveWish] = useState(0);
  const [showSurprise, setShowSurprise] = useState(false);
  const [surpriseMessage, setSurpriseMessage] = useState('');
  const [confettiActive, setConfettiActive] = useState(false);
  const [showBirthdayCard, setShowBirthdayCard] = useState(false);
  const [showWishCarousel, setShowWishCarousel] = useState(false);
  const [activeSection, setActiveSection] = useState('opening');
  const [hearts, setHearts] = useState([]);
  const [cursorHearts, setCursorHearts] = useState([]);

  const audioRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const wishIntervalRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCalmMode(true);
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, volume]);

  useEffect(() => {
    if (letterOpen && !isRevealed) {
      let index = 0;
      const typeSpeed = 30;

      const typeNextChar = () => {
        if (index < fullLetter.length) {
          setRevealedText(fullLetter.slice(0, index + 1));
          index++;
          typingTimeoutRef.current = setTimeout(typeNextChar, typeSpeed);
        }
      };

      typeNextChar();

      return () => {
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }
      };
    }
  }, [letterOpen, isRevealed]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        setLetterOpen(false);
        setGalleryOpen(false);
        setLightboxIndex(null);
        setShowBirthdayCard(false);
        setShowWishCarousel(false);
      }

      if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev > 0 ? prev - 1 : MEMORY_IMAGES.length - 1));
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev < MEMORY_IMAGES.length - 1 ? prev + 1 : 0));
        }
      }

      const newSequence = (easterEggSequence + e.key.toUpperCase()).slice(-5);
      setEasterEggSequence(newSequence);

      if (newSequence === 'LOVER') {
        setShowSparkles(true);
        setTimeout(() => setShowSparkles(false), 3000);
      }

      if (newSequence === 'PARTY') {
        triggerConfetti();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxIndex, easterEggSequence]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['opening', 'memories', 'letter', 'music', 'gallery', 'final'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (calmMode || window.innerWidth < 768) return;

      const newHeart = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      };

      setCursorHearts(prev => [...prev.slice(-3), newHeart]);
      setTimeout(() => {
        setCursorHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [calmMode]);

  useEffect(() => {
    if (calmMode) return;

    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 50
      };
      setHearts(prev => [...prev.slice(-20), newHeart]);
    }, 500);

    return () => clearInterval(interval);
  }, [calmMode]);

  const openLetter = () => {
    setLetterOpen(true);
    if (!isPlaying && audioRef.current) {
      setIsPlaying(true);
    }
  };

  const revealAll = () => {
    setIsRevealed(true);
    setRevealedText(fullLetter);
  };

  const copyMessage = () => {
    const message = `Happy Birthday ${FRIEND_NAME}! 🎉 Wishing you a year filled with love, laughter, and beautiful memories. 💖`;
    navigator.clipboard.writeText(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const triggerRandomSurprise = () => {
    const randomMessage = SURPRISE_MESSAGES[Math.floor(Math.random() * SURPRISE_MESSAGES.length)];
    setSurpriseMessage(randomMessage);
    setShowSurprise(true);
    setTimeout(() => setShowSurprise(false), 2000);
  };

  const triggerConfetti = () => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 3000);
  };

  const startWishCarousel = () => {
    setShowWishCarousel(true);
    let current = 0;
    wishIntervalRef.current = setInterval(() => {
      current = (current + 1) % BIRTHDAY_WISHES.length;
      setActiveWish(current);
    }, 2000);
  };

  const stopWishCarousel = () => {
    if (wishIntervalRef.current) {
      clearInterval(wishIntervalRef.current);
    }
    setShowWishCarousel(false);
  };

  const sharePage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Happy Birthday ${FRIEND_NAME}!`,
          text: `Join me in celebrating ${FRIEND_NAME}'s special day!`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      copyMessage();
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const FloatingHearts = () => {
    if (calmMode) return null;

    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-pink-300 opacity-60"
            initial={{
              x: heart.x,
              y: heart.y,
              scale: Math.random() * 0.5 + 0.5,
              rotate: Math.random() * 360,
            }}
            animate={{
              y: -100,
              x: heart.x + Math.random() * 100 - 50,
              rotate: heart.rotate + 360,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              ease: "linear",
            }}
          >
            <Heart fill="currentColor" size={20 + Math.random() * 20} />
          </motion.div>
        ))}
      </div>
    );
  };

  const Confetti = () => {
    if (!confettiActive) return null;

    return (
      <div className="fixed inset-0 pointer-events-none z-50">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${-10 - Math.random() * 20}%`,
            }}
            animate={{
              y: window.innerHeight + 100,
              x: Math.random() * 100 - 50,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              ease: "easeOut",
            }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: [
                  '#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8E53', '#00BBF9'
                ][Math.floor(Math.random() * 5)]
              }}
            />
          </motion.div>
        ))}
      </div>
    );
  };

  const BirthdayCard = () => (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, rotate: 180 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={() => setShowBirthdayCard(false)}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <motion.div
        className="relative bg-gradient-to-br from-yellow-400 via-pink-400 to-purple-500 p-1 rounded-3xl shadow-2xl max-w-sm w-full"
        onClick={(e) => e.stopPropagation()}
        whileHover={{ scale: 1.02 }}
      >
        <div className="bg-white rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 opacity-50" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400" />
          
          <motion.div
            className="absolute -top-4 -right-4 text-yellow-300"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles size={80} />
          </motion.div>
          
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Cake className="mx-auto text-yellow-500 mb-4" size={64} />
          </motion.div>
          
          <motion.h3 
            className="text-3xl font-bold text-gray-800 mb-3 font-serif"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            Happy Birthday!
          </motion.h3>
          
          <motion.p 
            className="text-gray-600 mb-6 text-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Wishing you a day filled with love, joy, and wonderful surprises! May this year bring you everything your heart desires.
          </motion.p>
          
          <motion.div 
            className="flex justify-center space-x-1 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: i * 0.2 
                }}
              >
                <Star className="text-yellow-400 fill-current" size={28} />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            onClick={() => setShowBirthdayCard(false)}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Close Card</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );

  const Navigation = () => (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/20">
      <div className="flex gap-4 text-sm font-medium">
        {[
          { id: 'opening', label: 'Home', emoji: '🏠' },
          { id: 'memories', label: 'Memories', emoji: '📸' },
          { id: 'letter', label: 'Letter', emoji: '💌' },
          { id: 'music', label: 'Music', emoji: '🎵' },
          { id: 'gallery', label: 'Gallery', emoji: '🌅' },
          { id: 'final', label: 'Final', emoji: '💫' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`px-3 py-1 rounded-full transition-all ${
              activeSection === item.id
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            <span className="hidden sm:inline">{item.label}</span>
            <span className="sm:hidden">{item.emoji}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      <audio ref={audioRef} src={SONG_SRC} loop />

      {/* Enhanced Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 animate-gradient" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.3),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.2),transparent_50%)]" />

      <FloatingHearts />
      <Confetti />

      {/* Cursor Hearts */}
      {cursorHearts.map(heart => (
        <motion.div
          key={heart.id}
          className="fixed text-pink-300 pointer-events-none z-40"
          initial={{ x: heart.x - 12, y: heart.y - 12, scale: 1, opacity: 1 }}
          animate={{ y: heart.y - 62, scale: 0, opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Heart fill="currentColor" size={16} />
        </motion.div>
      ))}

      {showSparkles && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 0.5,
              }}
            >
              <Sparkles className="text-yellow-300" size={20} />
            </motion.div>
          ))}
        </motion.div>
      )}

      <Navigation />

      {/* Opening Section */}
      <section id="opening" className="min-h-screen flex flex-col items-center justify-center px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-8"
        >
          <h1 className="font-serif italic text-5xl md:text-7xl text-pink-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] mb-4">
            Happy Birthday, {FRIEND_NAME} 💖
          </h1>
          <p className="text-xl md:text-2xl text-purple-700 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
            with love, from {AUTHOR_NAME}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            transition={{ duration: 0.5 }}
            className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 p-1 cursor-pointer"
            onClick={triggerRandomSurprise}
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
              <img
                src={FRIEND_IMAGE}
                alt={FRIEND_NAME}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.button
            className="absolute -bottom-2 -right-2 bg-white rounded-full p-3 shadow-lg border-2 border-pink-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            onMouseEnter={() => setShowVolume(true)}
            onMouseLeave={() => setShowVolume(false)}
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? (
              <Volume2 className="text-pink-500" size={24} />
            ) : (
              <VolumeX className="text-pink-500" size={24} />
            )}

            <AnimatePresence>
              {showVolume && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-white rounded-full px-4 py-2 shadow-lg"
                >
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-20"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto"
        >
          {[
            { icon: Gift, label: "Open Card", action: () => setShowBirthdayCard(true), bg: "from-yellow-400 via-pink-400 to-purple-500" },
            { icon: PartyPopper, label: "Confetti", action: triggerConfetti, bg: "from-purple-500 via-pink-500 to-red-500" },
            { icon: MessageCircle, label: "Wishes", action: startWishCarousel, bg: "from-blue-400 via-teal-400 to-green-400" },
            { icon: Share2, label: "Share", action: sharePage, bg: "from-indigo-400 via-purple-400 to-pink-400" },
          ].map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={item.action}
              className={`bg-gradient-to-r ${item.bg} text-white rounded-2xl p-4 shadow-lg border border-white/20 flex flex-col items-center gap-2 hover:shadow-xl transition-all`}
            >
              <item.icon size={24} />
              <span className="text-sm font-medium">{item.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.button
          onClick={() => scrollToSection('memories')}
          className="px-8 py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
        >
          Begin the Journey <ChevronDown size={20} />
        </motion.button>
      </section>

      {/* Memories Section */}
      <section id="memories" className="min-h-screen py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-center text-purple-900 mb-16 font-serif"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Memories That Glow 🌸
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEMORY_IMAGES.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                onClick={() => setLightboxIndex(index)}
                className="relative aspect-square rounded-lg overflow-hidden shadow-lg cursor-pointer group"
              >
                <img
                  src={img}
                  alt={MEMORY_CAPTIONS[index]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-semibold">{MEMORY_CAPTIONS[index]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Letter Section */}
      <section id="letter" className="min-h-screen py-20 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-center text-purple-900 mb-16 font-serif"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            The Letter in the Clouds 💌
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-pink-200 cursor-pointer"
            onClick={openLetter}
          >
            <div className="text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                💌
              </motion.div>
              <p className="text-xl text-purple-700">Click to open your special letter</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="min-h-screen py-20 px-4 flex flex-col items-center justify-center">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-purple-900 mb-12 text-center font-serif"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          The Soundtrack of Us 🎶
        </motion.h2>

        <div className="relative">
          <div className={`absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-2xl ${isPlaying ? 'animate-pulse' : ''}`} />

          <div className="relative bg-white/90 backdrop-blur-sm p-12 rounded-full shadow-2xl">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-32 h-32 flex items-center justify-center bg-gradient-to-br from-pink-400 to-purple-500 rounded-full hover:scale-110 transition-transform shadow-lg"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="text-white" size={48} />
              ) : (
                <Play className="text-white ml-2" size={48} />
              )}
            </button>
          </div>

          {isPlaying && (
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 bg-gradient-to-t from-pink-400 to-purple-400 rounded-full"
                  animate={{ height: [20, 60, 20] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          )}
        </div>

        <p className="mt-24 text-xl text-purple-800 text-center italic">
          Press Play for a Lover Moment 💕
        </p>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-center text-purple-900 mb-16 font-serif"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Our Gallery of Dreams 🌈
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {MEMORY_IMAGES.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setGalleryOpen(true)}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-xl cursor-pointer group"
              >
                <img
                  src={img}
                  alt={`Memory ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section id="final" className="min-h-screen py-20 px-4 flex flex-col items-center justify-center relative bg-gradient-to-b from-transparent to-indigo-900/30">
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 3 }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-2xl">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-white mb-8 font-serif"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Forever My Friend 🌙
          </motion.h2>

          <motion.blockquote 
            className="text-2xl md:text-3xl text-white/90 italic mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            "May you always see your own light, even in the dark."
          </motion.blockquote>

          <motion.p 
            className="text-xl text-white/80 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            💖 {AUTHOR_NAME}
          </motion.p>

          <motion.div 
            className="flex gap-4 justify-center mt-12 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button
              onClick={() => setCalmMode(!calmMode)}
              className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all flex items-center gap-2"
            >
              <Moon size={20} />
              {calmMode ? 'Normal Mode' : 'Calm Mode'}
            </button>

            <button
              onClick={copyMessage}
              className="px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full hover:scale-105 transition-transform flex items-center gap-2"
            >
              <Copy size={20} />
              Copy Message 💌
            </button>
          </motion.div>

          <motion.button
            onClick={() => scrollToSection('opening')}
            className="mt-8 text-white/60 hover:text-white transition-colors"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Back to Sky ✨
          </motion.button>
        </div>
      </section>

      {/* Modals */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setLetterOpen(false)}
          >
            <motion.div
              initial={{ rotateX: -90, opacity: 0, scale: 0.8 }}
              animate={{ rotateX: 0, opacity: 1, scale: 1 }}
              exit={{ rotateX: 90, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, type: "spring" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[80vh] overflow-auto"
              style={{ perspective: "1000px" }}
            >
              <div className="relative bg-gradient-to-br from-pink-50 via-white to-purple-50 rounded-lg shadow-2xl p-8 md:p-12 border-4 border-pink-200">
                <button
                  onClick={() => setLetterOpen(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 rounded-full p-1"
                  aria-label="Close letter"
                >
                  <X size={24} />
                </button>

                <div className="relative z-10">
                  <pre className="font-serif text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
                    {revealedText}
                  </pre>

                  {!isRevealed && revealedText.length < fullLetter.length && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                      onClick={revealAll}
                      className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300"
                    >
                      Reveal All
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {galleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setGalleryOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-serif italic text-pink-500">Our Memories 📸</h2>
                <button
                  onClick={() => setGalleryOpen(false)}
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 rounded-full p-1"
                  aria-label="Close gallery"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MEMORY_IMAGES.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    onClick={() => setLightboxIndex(index)}
                    className="relative aspect-square rounded-lg overflow-hidden shadow-lg cursor-pointer group"
                  >
                    <img
                      src={img}
                      alt={MEMORY_CAPTIONS[index]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-white font-semibold">{MEMORY_CAPTIONS[index]}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded-full p-2"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev > 0 ? prev - 1 : MEMORY_IMAGES.length - 1));
              }}
              className="absolute left-4 text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded-full p-2"
              aria-label="Previous image"
            >
              <ChevronLeft size={48} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev < MEMORY_IMAGES.length - 1 ? prev + 1 : 0));
              }}
              className="absolute right-4 text-white hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-white rounded-full p-2"
              aria-label="Next image"
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="max-w-4xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={MEMORY_IMAGES[lightboxIndex]}
                alt={MEMORY_CAPTIONS[lightboxIndex]}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <p className="text-white text-center mt-4 text-xl font-semibold">
                {MEMORY_CAPTIONS[lightboxIndex]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBirthdayCard && <BirthdayCard />}
      </AnimatePresence>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 bg-white rounded-full px-6 py-3 shadow-lg border-2 border-pink-300 flex items-center gap-2 z-50"
          >
            <Heart fill="currentColor" className="text-pink-500" size={20} />
            <span className="text-gray-800 font-semibold">Message copied with love 💞</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSurprise && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-yellow-400 to-pink-400 text-white px-8 py-6 rounded-2xl shadow-2xl text-center border-2 border-white/30">
              <Star className="mx-auto mb-2" fill="currentColor" size={32} />
              <p className="text-xl font-bold">{surpriseMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWishCarousel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-2xl p-6 max-w-md text-center shadow-lg border border-white/20 z-50"
          >
            <motion.p
              key={activeWish}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-lg font-semibold text-purple-700 mb-4"
            >
              {BIRTHDAY_WISHES[activeWish]}
            </motion.p>
            <button
              onClick={stopWishCarousel}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm hover:shadow-lg transition-all"
            >
              Stop Carousel
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 20s ease infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}