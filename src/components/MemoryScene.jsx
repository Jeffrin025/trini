
import { useEffect, useState, useRef } from 'react';

const MEMORY_IMAGES = [
  "/trini1.jpg",
  "/trini 3.jpg",
  "/trini5.jpg",
  "/trini 7.jpg",
  "/trinii.jpg",
  "/trini 6.jpg"
];

const memoryTexts = [
  "The laughter we chased.",
  "The roads we never forgot.",
  "How you made every field trip an unforgettable story.",
  "The dreams I still hold close to my heart. ",
  "The recent memories I hold closest to my heart. ",
  "The memories we'll carry forever."
];

export default function MemoryScene({ calmMode }) {
  const [visibleIndex, setVisibleIndex] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const memoryRefs = useRef([]);

  useEffect(() => {
    const observers = memoryRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setVisibleIndex(index);
          }
        },
        { threshold: 0.5 }
      );

      if (ref) {
        observer.observe(ref);
      }

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const handleImageLoad = (index) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  return (
    <div className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-purple-200/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-pink-200/10 rounded-full blur-2xl"></div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-1/6 animate-float">
        <div className="text-2xl text-rose-300/30">❀</div>
      </div>
      <div className="absolute bottom-1/3 right-1/4 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="text-xl text-purple-300/25">❀</div>
      </div>

      {/* Header Section */}
      <div className="pt-20 pb-12 text-center relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold text-rose-800 mb-6 font-serif">
            Our Memories
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-rose-700/80 font-light max-w-2xl mx-auto leading-relaxed">
            A collection of moments that tell our story, each one a precious memory etched in time
          </p>
        </div>
      </div>

      {MEMORY_IMAGES.map((image, index) => (
        <div
          key={index}
          ref={(el) => (memoryRefs.current[index] = el)}
          className="min-h-screen w-full flex items-center justify-center px-6 py-12 relative"
        >
          {/* Memory number indicator */}
          <div className="absolute top-8 left-8 md:top-16 md:left-16 z-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-rose-200 flex items-center justify-center shadow-lg">
                <span className="text-rose-700 font-semibold text-lg">{index + 1}</span>
              </div>
              <div className="h-0.5 w-12 bg-gradient-to-r from-rose-400 to-transparent"></div>
            </div>
          </div>

          <div className={`w-full max-w-6xl grid md:grid-cols-2 gap-12 md:gap-16 items-center ${
            index % 2 === 0 ? '' : 'md:grid-flow-dense'
          }`}>
            
            {/* Text Content */}
            <div
              className={`relative transition-all duration-1000 ease-out ${
                visibleIndex === index 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              } ${index % 2 === 0 ? '' : 'md:col-start-2'}`}
            >
              <div className="relative">
                {/* Decorative quote marks */}
                <div className="absolute -top-8 -left-4 text-6xl text-rose-300/40 font-serif">"</div>
                
                <p className="text-4xl md:text-5xl font-serif text-rose-900 leading-tight mb-8 relative z-10">
                  {memoryTexts[index]}
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-0.5 bg-gradient-to-r from-rose-400 to-pink-400"></div>
                  <span className="text-rose-600/70 font-light text-sm uppercase tracking-wider">
                    Memory {index + 1}
                  </span>
                </div>
              </div>
            </div>

            {/* Image Content */}
            <div
              className={`relative transition-all duration-1000 ease-out ${
                visibleIndex === index 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-95'
              } ${index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'}`}
            >
              <div className="relative group">
                {/* Main image container */}
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="aspect-[4/5] relative">
                    {/* Loading state */}
                    {!loadedImages[index] && (
                      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center z-5">
                        <div className="animate-pulse text-rose-400 text-lg">Loading precious memory...</div>
                      </div>
                    )}
                    
                    {/* Image */}
                    <img
                      src={image}
                      alt={`Memory ${index + 1}`}
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        !calmMode && visibleIndex === index ? 'animate-slow-zoom' : ''
                      } ${loadedImages[index] ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => handleImageLoad(index)}
                      onError={(e) => {
                        e.target.src = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800';
                        handleImageLoad(index);
                      }}
                    />
                    
                    {/* Overlay gradients */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-500/5 to-purple-500/5 z-5" />
                    
                    {/* Film grain effect */}
                    <div className="absolute inset-0 bg-film-grain opacity-[0.02] pointer-events-none z-15" />
                  </div>
                </div>

                {/* Decorative frame elements */}
                <div className="absolute -inset-4 border-2 border-rose-200/30 rounded-3xl pointer-events-none transition-all duration-500 group-hover:border-rose-300/50 group-hover:scale-105"></div>
                
                {/* Floating elements around image */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-rose-400/20 rounded-full blur-sm"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400/15 rounded-full blur-sm"></div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Footer */}
      <div className="py-16 text-center relative z-10">
        <div className="max-w-2xl mx-auto px-6">
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-8"></div>
          <p className="text-rose-600/60 text-lg font-light italic">
            "Every memory with you is a treasure I'll cherish forever"
          </p>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
}