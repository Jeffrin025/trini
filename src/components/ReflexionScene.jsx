import { useEffect, useState } from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';

const AUTHOR_NAME = "JAFFY";

const romanticQuotes = [
  "I miss our conversations that used to light up my days.",
  "Two years of silence, but my friendship for you never faded.",
  "I wish we could go back to how we used to be - laughing without a care. ",
  "You're still the friend I think of when something funny happens. ",
  "I'm sorry for the distance - I miss having you in my life. ",
  "No matter the time, you'll always be my best friend. "
];

export default function ReflectionScene({ calmMode }) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showSparkles, setShowSparkles] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Rotate quotes every 8 seconds
    const quoteInterval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % romanticQuotes.length);
    }, 8000);

    // Sparkle effect
    const sparkleInterval = setInterval(() => {
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 2000);
    }, 5000);

    return () => {
      clearInterval(quoteInterval);
      clearInterval(sparkleInterval);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-indigo-500  to-pink-900 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Enhanced Starfield Background */}
      <div className="absolute inset-0 bg-stars opacity-40 pointer-events-none" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/5 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/5 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slower" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-2xl animate-pulse-slow delay-1000" />

      {/* Shooting Stars */}
      {!calmMode && (
        <>
          <div className="absolute top-1/4 left-1/4 w-1 h-20 bg-gradient-to-b from-white to-transparent opacity-60 animate-shooting-star" />
          <div className="absolute top-1/3 right-1/3 w-1 h-16 bg-gradient-to-b from-white to-transparent opacity-50 animate-shooting-star delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-1 h-24 bg-gradient-to-b from-white to-transparent opacity-40 animate-shooting-star delay-4000" />
          <div className="absolute bottom-1/4 right-1/4 w-1 h-18 bg-gradient-to-b from-white to-transparent opacity-50 animate-shooting-star delay-6000" />
        </>
      )}

      {/* Floating Hearts */}
      <div className="absolute top-20 left-20 animate-float-slow">
        <Heart className="text-pink-400/20" size={24} fill="currentColor" />
      </div>
      <div className="absolute bottom-32 right-24 animate-float-slower" style={{ animationDelay: '1.5s' }}>
        <Heart className="text-purple-400/15" size={20} fill="currentColor" />
      </div>
      <div className="absolute top-40 right-32 animate-float-slow" style={{ animationDelay: '3s' }}>
        <Heart className="text-rose-400/25" size={16} fill="currentColor" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl text-center space-y-12">
        {/* Title */}
        <div className={`transition-all duration-2000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif">
            Forever Yours
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full mb-8" />
        </div>

        {/* Rotating Quotes */}
        <div className="min-h-[200px] flex items-center justify-center">
          <div className="relative">
            {/* Quote */}
            <blockquote className={`text-2xl md:text-4xl font-serif text-white leading-relaxed transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              "{romanticQuotes[currentQuoteIndex]}"
            </blockquote>
            
            {/* Quote Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-8">
              {romanticQuotes.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    index === currentQuoteIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/40 scale-100'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className={`mt-8 transition-all duration-2000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 border border-white/20">
            <Sparkles className="text-yellow-300" size={20} />
            <p className="text-lg text-white/90 font-light">
              You will always be my favorite person.
            </p>
            <Sparkles className="text-yellow-300" size={20} />
          </div>
        </div>
      </div>

      {/* Signature Section */}
      <div className="absolute bottom-12 left-0 right-0 text-center space-y-6">
        {/* Heart Divider */}
        <div className="flex justify-center items-center space-x-4 mb-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-white/30"></div>
          <Heart className="text-white/60" size={16} fill="currentColor" />
          <div className="w-12 h-px bg-gradient-to-r from-white/30 to-transparent"></div>
        </div>

        {/* Signature */}
        <div className={`transition-all duration-2000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-sm text-white/60 font-light tracking-wide">
            crafted with eternal love by{' '}
            <span className="text-white/80 font-medium bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
              {AUTHOR_NAME}
            </span>
          </p>
        </div>

        {/* Sparkle Effect */}
        {showSparkles && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/3 animate-ping">
              <Sparkles className="text-yellow-300/40" size={16} />
            </div>
            <div className="absolute bottom-1/3 right-1/4 animate-ping" style={{ animationDelay: '300ms' }}>
              <Sparkles className="text-yellow-300/30" size={12} />
            </div>
            <div className="absolute top-1/2 left-1/2 animate-ping" style={{ animationDelay: '600ms' }}>
              <Sparkles className="text-yellow-300/35" size={14} />
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-pink-500/8 to-purple-900/20 pointer-events-none" />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes shooting-star {
          0% {
            transform: translateY(-100px) translateX(0) rotate(45deg);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateY(200px) translateX(200px) rotate(45deg);
            opacity: 0;
          }
        }
        .animate-shooting-star {
          animation: shooting-star 3s ease-in-out infinite;
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        .animate-float-slower {
          animation: float-slower 12s ease-in-out infinite;
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.12; transform: scale(1.03); }
        }
        .animate-pulse-slower {
          animation: pulse-slower 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}