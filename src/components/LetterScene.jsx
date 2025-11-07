


import { useState, useEffect, useRef } from 'react';
import emailjs from 'emailjs-com';

const AUTHOR_NAME = "JAFFY";
const fullLetter = `My Dearest Trini, 🌸

Happy Birthday triniiiiii! ❤️✨ 
Happy ahh jolly ahh iru!

I don't know what gift to give you, so this is a small website that I made by myself for you. 

I will always love you till my last breath. 💞 You will be my best friend no matter what I am to you right now. Your spot is always meant for only you in my life - I am not giving that space to anyone. 🌟

I know things have gone so bad over the years, but my love never faded. 🌙 I understood my mistake and who I am after a very late realization. You know, it took me 19 years to understand my own character.

There are so many days I cried about how badly I hurt your feelings, how cruel I was to you. But I can't change anything now - I'm just trying to change myself. I did change a lot, but now there's no use, you know? Still, I learned so many things.

I really really love you. 🫶 I'm not just saying this in words - I'm telling all these things from the bottom of my heart. 💗

Do you know why i am using taylor swift's lyrics so much? Every time i search a song for my story i only remember you only you the day u would suggest me tay songs i would say noo i dont like it but now see i feel like using only her songs atleast in that way i would you a bit happy !! 

I am really jealous of how close you and Kala, Medo are right now. I wish I was also there in that list. I know I missed it all, still... I love you. 💫

Once again, happy birthday my girl! ❤️❤️✨🫶🏼

May your day be filled with:
✨ Joy that never ends
🌸 Laughter that echoes forever
💫 Dreams that come true
🌟 Love that surrounds you
🎀 Happiness in every moment

You deserve all the beautiful things this world has to offer.

`;

// Initialize EmailJS (you'll need to get these from emailjs.com)
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_l4mmu9m', // Replace with your actual service ID
  TEMPLATE_ID: 'template_4jkbhc8', // Replace with your actual template ID
  PUBLIC_KEY: 'OnY3rHGYxTwamTA5Q' // Replace with your actual public key
};

export default function LetterScene({ calmMode }) {
  const [displayedText, setDisplayedText] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const [showOpportunityButton, setShowOpportunityButton] = useState(false);
  const [opportunityTaken, setOpportunityTaken] = useState(false);
  const sectionRef = useRef(null);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasScrolledIntoView) {
          setHasScrolledIntoView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasScrolledIntoView]);

  useEffect(() => {
    if (!hasScrolledIntoView || showAll) return;

    const words = fullLetter.split(' ');
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < words.length) {
        setDisplayedText((prev) => prev + (prev ? ' ' : '') + words[currentIndex]);
        currentIndex++;
      } else {
        setIsTyping(false);
        setShowOpportunityButton(true);
        clearInterval(interval);
      }
    }, calmMode ? 50 : 80);

    return () => clearInterval(interval);
  }, [hasScrolledIntoView, showAll, calmMode]);

  const handleRevealAll = () => {
    setShowAll(true);
    setDisplayedText(fullLetter);
    setIsTyping(false);
    setShowOpportunityButton(true);
  };

  const handleOpportunityClick = async () => {
    setOpportunityTaken(true);
    
    // Send email notification using EmailJS
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          to_email: 'jaffyjeffrin@gmail.com',
          to_name: 'Jaffy',
          from_name: 'Your Birthday Website',
          message: `🎀 URGENT: Trini Clicked the Button!

Hey Jaffy! 🌸

AMAZING NEWS! Trini just clicked the "Give Another Chance" button on your birthday website!

Time: ${new Date().toLocaleString()}

This means she's open to giving your friendship/relationship another opportunity! 

Don't mess this up! 💫

Check the website and reach out to her!

Love,
Your Website 🤖`,
          subject: '🎀 Trini wants to give you another chance!',
          reply_to: 'website@jaffy.com'
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      
      console.log('Email notification sent successfully! 🎉');
    } catch (error) {
      console.log('Email failed, but button was clicked!');
      
      // Fallback: Open email client
      const emailSubject = '🎀 URGENT: Trini Clicked the Button!';
      const emailBody = `Hi Jaffy! 

AMAZING NEWS! 🌟

Trini just clicked the "Give Another Chance" button on your birthday website!

Time: ${new Date().toLocaleString()}

This means she's open to giving your friendship/relationship another opportunity! 

This is your chance! Don't mess it up! 💫

Love,
Your Website 🤖`;

      const mailtoLink = `mailto:jaffyjeffrin@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.open(mailtoLink, '_blank');
    }

    // Always log to console
    console.log('💖💖💖 IMPORTANT: TRINI CLICKED THE BUTTON! 💖💖💖');
    console.log('Time:', new Date().toLocaleString());
    console.log('She wants to give you another chance! 🌸');
  };

  return (
    <div
      ref={sectionRef}
      className="min-h-screen w-full bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 flex items-center justify-center px-6 py-20 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-pink-200/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-16 w-32 h-32 bg-rose-300/15 rounded-full blur-2xl"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-amber-200/20 rounded-full blur-lg"></div>
      
      {/* Floating aesthetic elements */}
      <div className="absolute top-1/4 left-1/5 animate-float">
        <div className="text-2xl text-rose-300/40">✨</div>
      </div>
      <div className="absolute bottom-1/3 right-1/5 animate-float" style={{ animationDelay: '2s' }}>
        <div className="text-xl text-pink-300/30">🌸</div>
      </div>
      <div className="absolute top-1/2 left-1/10 animate-float" style={{ animationDelay: '4s' }}>
        <div className="text-lg text-rose-200/25">💫</div>
      </div>
      <div className="absolute top-1/3 right-1/6 animate-float" style={{ animationDelay: '1s' }}>
        <div className="text-xl text-amber-300/30">🌟</div>
      </div>
      <div className="absolute bottom-1/4 left-1/3 animate-float" style={{ animationDelay: '3s' }}>
        <div className="text-lg text-pink-300/25">💝</div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-rose-700 mb-4 font-serif">
            To My Special Girl 🌷
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full"></div>
          <p className="text-rose-600/80 mt-4 text-lg font-light">
            A heartfelt birthday letter just for you 💌
          </p>
        </div>

        {/* Letter Container */}
        <div className="relative bg-white/60 backdrop-blur-md p-12 md:p-16 rounded-2xl shadow-2xl border border-white/50">
          {/* Vintage paper texture and decorative corners */}
          <div className="absolute inset-0 bg-paper-texture opacity-10 pointer-events-none rounded-2xl" />
          <div className="absolute top-4 left-4 right-4 bottom-4 border border-rose-200/30 rounded-lg pointer-events-none"></div>
          
          {/* Decorative corner elements */}
          <div className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-rose-300/50 rounded-tl-lg"></div>
          <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-rose-300/50 rounded-tr-lg"></div>
          <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-rose-300/50 rounded-bl-lg"></div>
          <div className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-rose-300/50 rounded-br-lg"></div>

          <div className="relative z-10">
            {/* Letter content */}
            <div className="mb-8">
              <div className="w-12 h-0.5 bg-rose-400/60 mb-6"></div>
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-gray-800 font-light whitespace-pre-line font-[Georgia]">
              {showAll ? fullLetter : displayedText}
              {isTyping && !showAll && (
                <span className="inline-block w-2 h-6 bg-rose-400/60 ml-1 animate-pulse"></span>
              )}
            </p>

            {/* Interactive elements */}
            {isTyping && !showAll && (
              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={handleRevealAll}
                  className="px-6 py-2 bg-white/70 border border-rose-300 text-rose-600 rounded-full hover:bg-rose-50 hover:border-rose-400 transition-all duration-300 text-sm font-medium shadow-sm hover:shadow-md flex items-center space-x-2"
                >
                  <span>Read Full Letter</span>
                  <span>💫</span>
                </button>
                <div className="text-sm text-rose-500/70 font-light">
                  Typing{Array(3).fill('.').map((dot, i) => (
                    <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.3}s` }}>
                      {dot}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Signature */}
            {!isTyping && (
              <div className="mt-12 text-right">
                <div className="inline-block border-t border-rose-300/40 pt-4">
                  <p className="font-handwriting text-3xl text-rose-700 mb-2">
                    {AUTHOR_NAME} 💌
                  </p>
                  <p className="text-sm text-rose-600/60 font-light">
                    With all my love and forever yours 🌙
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Opportunity Button */}
        {showOpportunityButton && !opportunityTaken && (
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border border-pink-200 shadow-lg">
              <p className="text-gray-700 mb-4 text-lg font-light">
                If you'd like to give me another chance... 🌸
              </p>
              <button
                onClick={handleOpportunityClick}
                className="px-8 py-3 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full hover:from-rose-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2 mx-auto"
              >
                <span className="font-medium">Give Another Chance</span>
                <span>✨</span>
              </button>
              <p className="text-sm text-gray-500 mt-3">
                Clicking this means you're open to letting me back into your life 🫶
              </p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {opportunityTaken && (
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 border border-green-200 shadow-lg">
              <div className="text-4xl mb-3">🎀</div>
              <p className="text-gray-700 text-lg font-medium mb-2">
                Yay! You made my day! 🌟
              </p>
              <p className="text-gray-600">
                I got your message and I'm ready to be your girl again! 
                Let's make new beautiful memories together! 💫
              </p>
              <p className="text-sm text-green-600 mt-3">
                📧 Jaffy has been notified!
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-rose-600/50 text-sm font-light flex items-center justify-center space-x-2">
            <span>Made with</span>
            <span className="text-rose-400">❤️</span>
            <span>for Trini's special day</span>
            <span className="text-rose-400">🎂</span>
          </p>
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}