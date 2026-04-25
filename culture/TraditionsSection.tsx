
'use client';

export default function TraditionsSection() {
  const processes = [
    {
      title: "User Research & Discovery",
      description: "We dive deep into understanding your users' needs, behaviors, and pain points through comprehensive research methodologies and user interviews.",
      image: "https://readdy.ai/api/search-image?query=UX%20research%20process%20with%20user%20interviews%2C%20personas%2C%20journey%20maps%2C%20sticky%20notes%20on%20wall%2C%20design%20thinking%20workshop%2C%20research%20methodology%2C%20user-centered%20design%20approach%2C%20professional%20design%20team%20collaboration&width=800&height=600&seq=user-research-process&orientation=landscape"
    },
    {
      title: "Ideation & Concept Design",
      description: "Our creative team transforms insights into innovative concepts through brainstorming sessions, sketching, and rapid prototyping techniques.",
      image: "https://readdy.ai/api/search-image?query=Creative%20brainstorming%20session%20with%20designers%20sketching%20app%20ideas%2C%20concept%20development%2C%20wireframes%20on%20whiteboard%2C%20design%20thinking%20process%2C%20innovative%20ideation%20workshop%2C%20collaborative%20creative%20process&width=800&height=600&seq=ideation-process&orientation=landscape"
    },
    {
      title: "Prototyping & Testing",
      description: "We build interactive prototypes and conduct usability testing to validate design decisions and ensure optimal user experience before development.",
      image: "https://readdy.ai/api/search-image?query=App%20prototype%20testing%20with%20users%2C%20usability%20testing%20session%2C%20designers%20observing%20user%20interaction%2C%20mobile%20app%20wireframes%2C%20user%20experience%20validation%2C%20iterative%20design%20process%2C%20professional%20UX%20testing%20environment&width=800&height=600&seq=prototype-testing&orientation=landscape"
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-slate-900 to-blue-900 text-white px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-serif">
            Our Design Methodology
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            Discover our proven design process that transforms ideas into exceptional digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {processes.map((process, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-800/80 to-blue-800/60 backdrop-blur-sm border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div 
                className="h-48 sm:h-56 md:h-64 bg-cover bg-center relative"
                style={{ backgroundImage: `url('${process.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>
              
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-blue-300 font-serif">
                  {process.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed">
                  {process.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
