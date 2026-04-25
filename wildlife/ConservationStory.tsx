
'use client';

export default function ConservationStory() {
  return (
    <section 
      className="py-16 sm:py-20 bg-emerald-900 relative"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20technology%20innovation%20center%20with%20sustainable%20app%20development%20practices%2C%20green%20computing%20environment%2C%20eco-friendly%20software%20development%2C%20clean%20energy%20powered%20servers%2C%20environmental%20responsibility%20in%20tech%20industry%2C%20sustainable%20digital%20innovation%20workspace%2C%20green%20technology%20atmosphere&width=1920&height=1080&seq=sustainable-tech&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-emerald-900/80" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 text-center">
        <div className="mb-12 sm:mb-16">
          <h2 className="cursor-hover text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 font-serif leading-tight">
            SUSTAINABLE<br />
            <span className="text-emerald-400">INNOVATION</span>
          </h2>
          <p className="cursor-hover text-base sm:text-lg lg:text-xl text-white/90 font-light leading-relaxed max-w-4xl mx-auto mb-6 sm:mb-8">
            Every app we create contributes to a better digital future. Our commitment to sustainable development practices ensures responsible technology innovation for generations to come.
          </p>
          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg text-emerald-100 max-w-3xl mx-auto">
            <p className="cursor-hover hover:text-emerald-300 transition-colors duration-300">
              🌱 Green coding practices reducing carbon footprint
            </p>
            <p className="cursor-hover hover:text-emerald-300 transition-colors duration-300">
              ♻️ Sustainable software development lifecycle
            </p>
            <p className="cursor-hover hover:text-emerald-300 transition-colors duration-300">
              🤝 Community partnerships supporting tech education
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <div className="cursor-hover bg-black/60 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <i className="ri-leaf-line text-2xl sm:text-3xl text-emerald-400 group-hover:text-emerald-300 transition-colors"></i>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400 group-hover:text-emerald-300 mb-1 sm:mb-2 transition-colors">
              50%
            </div>
            <div className="text-white/70 text-xs sm:text-sm leading-tight">Carbon Reduction</div>
          </div>
          
          <div className="cursor-hover bg-black/60 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <i className="ri-recycle-line text-2xl sm:text-3xl text-emerald-400 group-hover:text-emerald-300 transition-colors"></i>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400 group-hover:text-emerald-300 mb-1 sm:mb-2 transition-colors">
              100%
            </div>
            <div className="text-white/70 text-xs sm:text-sm leading-tight">Renewable Energy</div>
          </div>
          
          <div className="cursor-hover bg-black/60 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <i className="ri-graduation-cap-line text-2xl sm:text-3xl text-emerald-400 group-hover:text-emerald-300 transition-colors"></i>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400 group-hover:text-emerald-300 mb-1 sm:mb-2 transition-colors">
              1000+
            </div>
            <div className="text-white/70 text-xs sm:text-sm leading-tight">Students Trained</div>
          </div>
          
          <div className="cursor-hover bg-black/60 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <i className="ri-community-line text-2xl sm:text-3xl text-emerald-400 group-hover:text-emerald-300 transition-colors"></i>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400 group-hover:text-emerald-300 mb-1 sm:mb-2 transition-colors">
              25+
            </div>
            <div className="text-white/70 text-xs sm:text-sm leading-tight">Community Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
}
