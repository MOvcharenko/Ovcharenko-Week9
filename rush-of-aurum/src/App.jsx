import React, { useState, useEffect } from 'react';
import { Play, Calendar, Map, Users, Sparkles } from 'lucide-react';

export default function RushOfAurum() {
  const [scrollY, setScrollY] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const conceptArt = [
    {
      title: "The Neon Frontier",
      description: "Explore a vast open world where dusty saloons meet holographic billboards, and data miners prospect for digital gold in the wasteland.",
      icon: Map
    },
    {
      title: "Augmented Outlaws",
      description: "Customize your cyber-cowboy with neural implants, holographic weapons, and cutting-edge tech hidden beneath weathered leather.",
      icon: Users
    },
    {
      title: "Data Rush",
      description: "Strike it rich in the new gold rush. Hack server farms, trade crypto-nuggets, and survive in a lawless digital frontier.",
      icon: Sparkles
    }
  ];

  return (
    <div className="bg-black text-gray-100 font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-purple-900/30 to-black"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        
        {/* Placeholder for hero image - replace with your AI generated art */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyMTUsMCwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
        
        <div className="relative z-10 text-center px-4 space-y-8">
          {/* Logo/Title Treatment - Replace with your AI logo */}
          <div className="space-y-4">
            <h1 className="text-7xl md:text-9xl font-bold tracking-wider">
              <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]">
                RUSH
              </span>
            </h1>
            <h2 className="text-5xl md:text-7xl font-bold tracking-widest">
              <span className="text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                OF AURUM
              </span>
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide">
            1849. Reimagined. 2089.
          </p>
          
          <p className="text-lg md:text-xl text-cyan-400 font-medium">
            An Open World RPG
          </p>
          
          <button 
            onClick={() => setShowVideo(true)}
            className="group mt-8 px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:shadow-[0_0_50px_rgba(251,191,36,0.6)]"
          >
            <span className="flex items-center gap-3">
              <Play className="w-6 h-6" />
              WATCH TEASER
            </span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-amber-500 rounded-full" />
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideo && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setShowVideo(false)}
        >
          <div className="relative max-w-4xl w-full aspect-video bg-gray-900 rounded-lg overflow-hidden border-2 border-amber-500/30">
            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
              {/* Replace this placeholder with your video embed */}
              <div className="text-center space-y-4">
                <Play className="w-20 h-20 mx-auto opacity-50" />
                <p className="text-xl">Insert your 10s teaser video here</p>
                <p className="text-sm">Use: &lt;video&gt; tag or YouTube embed</p>
              </div>
            </div>
            <button 
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* About Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black via-purple-950/20 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
            The Digital Frontier Awaits
          </h2>
          <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
            The year is 2089. The American West has been reborn as a neon-lit dystopia where fortune seekers hack their way to riches. 
            In the wasteland between megacities, data is the new gold. Outlaws, hackers, and cyber-cowboys rush to stake their claim. 
            Will you strike it rich... or die trying?
          </p>
        </div>
      </section>

      {/* Concept Art Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-amber-400">
            World of Aurum
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {conceptArt.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-gradient-to-b from-gray-900 to-black border border-cyan-500/20 rounded-lg overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:transform hover:scale-105"
                >
                  {/* Placeholder for concept art images */}
                  <div className="aspect-video bg-gradient-to-br from-purple-900/30 via-amber-900/20 to-cyan-900/30 flex items-center justify-center border-b border-cyan-500/20">
                    <Icon className="w-20 h-20 text-amber-500/30 group-hover:text-amber-400/50 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs text-gray-400 bg-black/70 px-3 py-1 rounded">Replace with AI concept art</p>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-amber-400 group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Game Info Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black via-amber-950/10 to-black">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <Calendar className="w-12 h-12 mx-auto text-cyan-400" />
              <h3 className="text-xl font-bold text-amber-400">Release</h3>
              <p className="text-gray-400">Coming 2026</p>
            </div>
            <div className="space-y-2">
              <Map className="w-12 h-12 mx-auto text-cyan-400" />
              <h3 className="text-xl font-bold text-amber-400">Genre</h3>
              <p className="text-gray-400">Open World RPG</p>
            </div>
            <div className="space-y-2">
              <Users className="w-12 h-12 mx-auto text-cyan-400" />
              <h3 className="text-xl font-bold text-amber-400">Platform</h3>
              <p className="text-gray-400">PC, Console</p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">
            Behind the Digital Curtain
          </h2>
          
          <div className="bg-gray-900/50 border border-cyan-500/20 rounded-lg p-8 backdrop-blur">
            <h3 className="text-2xl font-bold text-amber-400 mb-6">AI-Powered Creative Workflow</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-black/30 rounded border-l-4 border-amber-500">
                <div className="bg-amber-500 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-cyan-400 mb-1">Game Branding</h4>
                  <p className="text-gray-400 text-sm mb-2">DALL-E 3 / Midjourney</p>
                  <p className="text-gray-300">Generated logo and title treatment establishing the cyberpunk-western aesthetic</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-black/30 rounded border-l-4 border-cyan-500">
                <div className="bg-cyan-500 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-cyan-400 mb-1">World Concept Art</h4>
                  <p className="text-gray-400 text-sm mb-2">Midjourney / Leonardo.ai</p>
                  <p className="text-gray-300">Created 3 key environmental and character pieces showcasing the unique fusion world</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-black/30 rounded border-l-4 border-purple-500">
                <div className="bg-purple-500 text-black font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-cyan-400 mb-1">Teaser Trailer</h4>
                  <p className="text-gray-400 text-sm mb-2">Runway Gen-3 / Pika + Udio</p>
                  <p className="text-gray-300">Produced 10-second cinematic teaser with AI-generated visuals and western-synthwave score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-t from-black via-amber-950/20 to-black">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
            The Rush Begins Soon
          </h2>
          <p className="text-xl text-gray-300">
            Be the first to strike digital gold. Join the waitlist for exclusive updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              Wishlist on Steam
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-cyan-500 hover:bg-cyan-500/10 text-cyan-400 font-bold text-lg rounded-full transition-all duration-300">
              Join Discord
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <p className="text-gray-500 text-sm">
            Rush of Aurum © 2025 | A student project showcasing AI-powered game development workflow
          </p>
          <div className="flex justify-center gap-6 text-gray-400">
            <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Discord</a>
            <a href="#" className="hover:text-amber-400 transition-colors">YouTube</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}