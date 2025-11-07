import { useState, useEffect, useRef } from 'react';
import IntroScene from './components/IntroScene';
import LetterScene from './components/LetterScene';
import MemoryScene from './components/MemoryScene';
import MusicScene from './components/MusicScene';
import ReflectionScene from './components/ReflexionScene';
import { Volume2, VolumeX } from 'lucide-react';

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [calmMode, setCalmMode] = useState(false);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (hasStarted && !calmMode) {
      audioRef.current = new Audio('/BrunoMars.mp3');
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [hasStarted, calmMode]);

  const toggleBackgroundMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  if (!hasStarted) {
    return <IntroScene onStart={() => setHasStarted(true)} />;
  }

  return (
    <div className="relative">
      <div className="fixed top-6 right-6 z-50 flex gap-3">
        <button
          onClick={toggleBackgroundMusic}
          className="bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full text-white hover:bg-black/30 transition-all duration-300 flex items-center gap-2"
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      <LetterScene calmMode={calmMode} />
      <MemoryScene calmMode={calmMode} />
      <MusicScene calmMode={calmMode} />
      <ReflectionScene calmMode={calmMode} />
    </div>
  );
}

export default App;