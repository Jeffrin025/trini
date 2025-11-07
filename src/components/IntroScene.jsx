import { useState, useEffect } from 'react';

const FRIEND_NAME = "Trini";
const AUTHOR_NAME = "Jaffy";
const FRIEND_IMAGE = "/trinita.jpg";

export default function IntroScene({ onStart }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = FRIEND_IMAGE;
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50">
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/20 pointer-events-none" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <div
          className={`relative mb-12 transition-all duration-2000 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-radial from-pink-200/40 via-transparent to-transparent blur-3xl" />
          <img
            src={FRIEND_IMAGE}
            alt={FRIEND_NAME}
            className="relative w-64 h-64 object-cover rounded-full shadow-2xl ring-4 ring-white/50"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>

        <div className="text-center space-y-4 animate-fade-in-up">
          <h1 className="text-6xl md:text-7xl font-serif text-gray-800 tracking-wide">
            Happy Birthday, <span className="text-rose-400">{FRIEND_NAME}</span>
          </h1>
          <p className="text-xl text-gray-600 font-light">
            A letter from {AUTHOR_NAME}
          </p>
        </div>

        <button
          onClick={onStart}
          className="mt-16 group relative px-8 py-3 text-lg text-gray-700 font-light tracking-wider transition-all duration-300"
        >
          <span className="relative z-10">Open the Story</span>
          <span className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent group-hover:via-rose-400 transition-all duration-500" />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-rose-400 shadow-glow-rose group-hover:w-full transition-all duration-500" />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/30 to-transparent pointer-events-none" />
    </div>
  );
}