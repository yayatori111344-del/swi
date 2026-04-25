
'use client';

import { useEffect, useState } from 'react';

export default function AnimalSpotlight() {
  const [activeApp, setActiveApp] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveApp(prev => (prev + 1) % apps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const apps = [
    {
      name: "FinTech Revolution",
      category: "Financial Technology",
      description: "A groundbreaking mobile banking app that transformed how users manage their finances. Features include AI-powered budgeting, instant transfers, and advanced security.",
      features: ["AI-powered insights", "Biometric authentication", "Real-time notifications"],
      image: "https://readdy.ai/api/search-image?query=Modern%20fintech%20mobile%20app%20interface%20displayed%20on%20smartphone%20with%20clean%20banking%20dashboard%2C%20financial%20charts%2C%20transaction%20history%2C%20budget%20management%20tools%2C%20professional%20blue%20and%20white%20design%2C%20sleek%20UI%20elements%2C%20mobile%20banking%20innovation&width=800&height=600&seq=fintech-app&orientation=landscape"
    },
    {
      name: "HealthCare Connect",
      category: "Healthcare & Wellness",
      description: "An innovative healthcare app connecting patients with medical professionals. Features telemedicine, appointment scheduling, and health tracking capabilities.",
      features: ["Telemedicine consultations", "Health data tracking", "Appointment management"],
      image: "https://readdy.ai/api/search-image?query=Healthcare%20mobile%20app%20interface%20showing%20patient%20dashboard%20with%20medical%20appointments%2C%20health%20metrics%2C%20doctor%20consultation%20features%2C%20clean%20medical%20design%2C%20green%20and%20white%20color%20scheme%2C%20modern%20healthcare%20technology&width=800&height=600&seq=healthcare-app&orientation=landscape"
    },
    {
      name: "EcoCommerce Hub",
      category: "E-commerce & Retail",
      description: "A sustainable shopping platform that revolutionized online retail. Features eco-friendly product discovery, carbon footprint tracking, and sustainable shipping options.",
      features: ["Eco-friendly products", "Carbon tracking", "Sustainable shipping"],
      image: "https://readdy.ai/api/search-image?query=E-commerce%20mobile%20app%20interface%20displaying%20sustainable%20products%2C%20shopping%20cart%2C%20eco-friendly%20badges%2C%20green%20design%20elements%2C%20product%20catalog%2C%20modern%20retail%20app%20design%2C%20clean%20shopping%20experience&width=800&height=600&seq=ecommerce-app&orientation=landscape"
    },
    {
      name: "FitLife Tracker",
      category: "Fitness & Lifestyle",
      description: "A comprehensive fitness app that motivates users to achieve their health goals. Features workout plans, nutrition tracking, and social fitness challenges.",
      features: ["Personalized workouts", "Nutrition tracking", "Social challenges"],
      image: "https://readdy.ai/api/search-image?query=Fitness%20mobile%20app%20interface%20showing%20workout%20tracking%2C%20exercise%20routines%2C%20health%20statistics%2C%20progress%20charts%2C%20orange%20and%20dark%20theme%2C%20modern%20fitness%20app%20design%2C%20motivational%20dashboard&width=800&height=600&seq=fitness-app&orientation=landscape"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="cursor-hover text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 font-serif leading-tight">
                FEATURED
                <br />
                <span className="text-blue-400">PROJECTS</span>
              </h2>
              <p className="text-lg sm:text-xl text-blue-100 font-light leading-relaxed">
                Discover award-winning applications that showcase our innovative design approach
              </p>
            </div>

            <div className="flex space-x-2">
              {apps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveApp(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeApp ? 'bg-blue-400 scale-125' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-black/70 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-2xl border border-blue-400/20">
            <div key={activeApp} className="space-y-4 sm:space-y-6">
              <div 
                className="w-full h-48 sm:h-56 lg:h-64 rounded-lg mb-4 sm:mb-6"
                style={{
                  backgroundImage: `url('${apps[activeApp].image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              
              <div>
                <h3 className="cursor-hover text-2xl sm:text-3xl font-bold text-white mb-2">
                  {apps[activeApp].name}
                </h3>
                <p className="text-blue-400 italic text-base sm:text-lg mb-3 sm:mb-4">
                  {apps[activeApp].category}
                </p>
                <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                  {apps[activeApp].description}
                </p>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h4 className="text-blue-300 font-semibold text-sm sm:text-base">Key Features:</h4>
                {apps[activeApp].features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-white/70 text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
