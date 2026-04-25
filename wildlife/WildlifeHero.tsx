
'use client';

export default function WildlifeHero() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-8"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20mobile%20app%20development%20showcase%20with%20multiple%20smartphones%20displaying%20innovative%20app%20interfaces%2C%20clean%20professional%20workspace%20with%20designers%20working%20on%20app%20prototypes%2C%20vibrant%20app%20icons%20and%20UI%20elements%2C%20creative%20digital%20design%20environment%2C%20technology%20innovation%20atmosphere%2C%20sleek%20devices%20and%20coding%20screens&width=1920&height=1080&seq=mobile-apps-hero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70" />
      
      <div className="relative z-10 text-center max-w-6xl w-full">
        <h1 className="cursor-hover text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 font-serif leading-tight">
          MOBILE
          <br />
          <span className="text-blue-400">INNOVATION</span>
        </h1>
        
        <p className="cursor-hover text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-12 font-light leading-relaxed max-w-4xl mx-auto px-4">
          Discover the future of mobile applications with Swiam Ltd's innovative design solutions 
          that transform ideas into exceptional digital experiences
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-12 sm:mt-16">
          {[
            { number: '500+', label: 'Apps Created' },
            { number: '50+', label: 'Happy Clients' },
            { number: '10M+', label: 'App Downloads' },
            { number: '4.9', label: 'Rating' }
          ].map((stat, i) => (
            <div key={i} className="cursor-hover text-center group hover:scale-110 transition-all duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-400 group-hover:text-blue-300 mb-1 sm:mb-2">
                {stat.number}
              </div>
              <div className="text-white/80 text-xs sm:text-sm tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
