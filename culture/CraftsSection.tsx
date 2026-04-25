
'use client';

import Link from 'next/link';

export default function CraftsSection() {
  const services = [
    {
      title: "UI/UX Design",
      description: "Create beautiful and intuitive user interfaces that provide exceptional user experiences across all devices and platforms.",
      skills: ["Interface Design", "User Experience", "Prototyping"],
      icon: "🎨"
    },
    {
      title: "Mobile Development",
      description: "Build powerful native and cross-platform mobile applications using the latest technologies and frameworks.",
      skills: ["iOS Development", "Android Apps", "Cross-Platform"],
      icon: "📱"
    },
    {
      title: "Frontend Engineering",
      description: "Develop responsive web applications with modern frameworks and cutting-edge technologies for optimal performance.",
      skills: ["React Development", "Vue.js", "Modern CSS"],
      icon: "⚡"
    },
    {
      title: "Backend Solutions",
      description: "Create robust server-side applications and APIs that power your digital products with scalability and security.",
      skills: ["API Development", "Database Design", "Cloud Solutions"],
      icon: "🔧"
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-blue-900 to-slate-900 text-white px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-serif">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions from concept to deployment, crafted with expertise and innovation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gradient-to-b from-slate-800/60 to-blue-800/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              <div className="text-center mb-6">
                <div className="text-4xl sm:text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-300 font-serif mb-3 sm:mb-4">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="space-y-2 sm:space-y-3">
                <h4 className="font-semibold text-blue-400 text-sm sm:text-base">Expertise Areas:</h4>
                <ul className="space-y-1 sm:space-y-2">
                  {service.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-xs sm:text-sm text-gray-300 flex items-center">
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 sm:mr-3 flex-shrink-0"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 sm:mt-16 md:mt-20">
          <Link href="/plan-safari">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg md:text-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 whitespace-nowrap cursor-pointer">
              Start Your Project
            </button>
          </Link>
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-full text-base sm:text-lg md:text-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 whitespace-nowrap cursor-pointer">
            Share Your Feedback
          </button>
        </div>
      </div>
    </section>
  );
}
