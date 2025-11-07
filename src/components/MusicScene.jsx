import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Heart, Music } from 'lucide-react';

const SONG_SRC = "/BrunoMars.mp3";

export default function MusicScene({ calmMode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioVolume, setAudioVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [showVisualizer, setShowVisualizer] = useState(false);
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(SONG_SRC);
    audioRef.current.volume = isMuted ? 0 : audioVolume;

    const updateMetadata = () => {
      setDuration(audioRef.current?.duration || 0);
    };

    const updateTime = () => {
      setCurrentTime(audioRef.current?.currentTime || 0);
    };

    audioRef.current.addEventListener('loadedmetadata', updateMetadata);
    audioRef.current.addEventListener('timeupdate', updateTime);
    audioRef.current.addEventListener('ended', () => {
      setIsPlaying(false);
      setShowVisualizer(false);
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeEventListener('loadedmetadata', updateMetadata);
        audioRef.current.removeEventListener('timeupdate', updateTime);
        audioRef.current = null;
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioVolume, isMuted]);

  useEffect(() => {
    if (showVisualizer && isPlaying) {
      startVisualizer();
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  }, [showVisualizer, isPlaying]);

  const startVisualizer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaElementSource(audioRef.current);

    source.connect(analyser);
    analyser.connect(audioContext.destination);
    analyser.fftSize = 256;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;

        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#f472b6');
        gradient.addColorStop(0.5, '#c084fc');
        gradient.addColorStop(1, '#818cf8');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
      }
    };

    draw();
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setShowVisualizer(false);
      } else {
        audioRef.current.play();
        if (!calmMode) setShowVisualizer(true);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current || duration === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setAudioVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-white/20 to-white/40 pointer-events-none" />
      
      {/* Animated Background Elements */}
      {!calmMode && (
        <>
          <div className="absolute top-20 left-10 w-3 h-3 bg-yellow-300/40 rounded-full animate-float-slow" />
          <div className="absolute top-40 right-20 w-4 h-4 bg-pink-300/50 rounded-full animate-float-slower" />
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-purple-300/40 rounded-full animate-float-slow delay-1000" />
          <div className="absolute top-1/2 right-16 w-2 h-2 bg-rose-300/60 rounded-full animate-float-slower delay-500" />
        </>
      )}

      {/* Floating Music Notes */}
      <div className="absolute top-1/4 left-1/5 animate-float">
        <Music className="text-rose-300/30" size={24} />
      </div>
      <div className="absolute bottom-1/3 right-1/4 animate-float" style={{ animationDelay: '2s' }}>
        <Heart className="text-purple-300/25" size={20} />
      </div>

      <div className="relative z-10 text-center w-full max-w-2xl">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-serif">
            Our Song
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-purple-400 mx-auto rounded-full mb-4"></div>
          <p className="text-xl text-gray-600 font-light">
            A melody that reminds me of you
          </p>
        </div>

        {/* Main Player */}
        <div className="bg-white/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
          {/* Album Art Placeholder */}
          <div className="relative mx-auto mb-8 w-48 h-48 rounded-2xl overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-purple-300 flex items-center justify-center">
              <Music className="text-white/80" size={64} />
            </div>
            <div className="absolute inset-0 bg-film-grain opacity-10 pointer-events-none" />
            
            {/* Rotating vinyl effect when playing */}
            {isPlaying && (
              <div className="absolute inset-4 rounded-full border-8 border-white/30 animate-spin-slow"></div>
            )}
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="group relative w-20 h-20 rounded-full bg-gradient-to-br from-rose-400 to-purple-500 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 flex items-center justify-center mb-8"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping-slow" />
            
            {isPlaying ? (
              <Pause className="relative z-10 text-white" size={28} strokeWidth={2} />
            ) : (
              <Play className="relative z-10 text-white ml-1" size={28} strokeWidth={2} />
            )}
          </button>

          {/* Progress Bar */}
          {duration > 0 && (
            <div className="space-y-4">
              <div 
                className="relative h-2 bg-gray-200/50 rounded-full cursor-pointer group"
                onClick={handleProgressClick}
              >
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-rose-400 to-purple-400 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border border-rose-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ left: `calc(${progress}% - 8px)` }}
                />
              </div>

              <div className="flex justify-between text-sm text-gray-600 font-medium">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          )}

          {/* Volume Controls */}
          <div className="flex items-center justify-center space-x-4 mt-6">
            <button
              onClick={toggleMute}
              className="text-gray-600 hover:text-rose-500 transition-colors duration-300"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : audioVolume}
              onChange={handleVolumeChange}
              className="w-24 accent-rose-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Visualizer */}
        {showVisualizer && !calmMode && (
          <div className="mt-8 bg-black/10 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
            <canvas
              ref={canvasRef}
              width={600}
              height={150}
              className="w-full h-full rounded-lg"
            />
          </div>
        )}

        {/* Romantic Quote */}
        <div className="mt-12 text-center">
          <p className="text-gray-600/80 italic font-light text-lg">
            "Music is the language of the heart, and this song speaks of you"
          </p>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes ping-slow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        .animate-ping-slow {
          animation: ping-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}