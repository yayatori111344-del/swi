
'use client';

import { useEffect, useState } from 'react';

interface PhotoGalleryProps {
  isActive: boolean;
}

export default function PhotoGallery({ isActive }: PhotoGalleryProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsVisible(true), 200);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const projects = [
    {
      id: 1,
      src: "https://readdy.ai/api/search-image?query=Professional%20fintech%20mobile%20app%20interface%20showcase%20on%20modern%20smartphone%20with%20clean%20banking%20dashboard%2C%20financial%20charts%2C%20transaction%20history%2C%20award-winning%20app%20design%2C%20modern%20UI%2FUX&width=600&height=800&seq=portfolio-fintech&orientation=portrait",
      title: "FinTech Banking App",
      category: "Financial Technology",
      size: 'h-64 sm:h-72 lg:h-80'
    },
    {
      id: 2,
      src: "https://readdy.ai/api/search-image?query=Healthcare%20mobile%20app%20interface%20displayed%20on%20tablet%20showing%20patient%20management%20dashboard%2C%20medical%20appointments%2C%20health%20tracking%20features%2C%20professional%20medical%20app%20design%2C%20clean%20healthcare%20UI&width=800&height=600&seq=portfolio-healthcare&orientation=landscape",
      title: "Healthcare Platform",
      category: "Medical Technology",
      size: 'h-72 sm:h-80 lg:h-96'
    },
    {
      id: 3,
      src: "https://readdy.ai/api/search-image?query=E-commerce%20mobile%20app%20interface%20showing%20product%20catalog%2C%20shopping%20cart%2C%20checkout%20process%2C%20modern%20retail%20app%20design%2C%20successful%20online%20shopping%20platform%2C%20clean%20commercial%20UI&width=600&height=600&seq=portfolio-ecommerce&orientation=squarish",
      title: "E-commerce Solution",
      category: "Retail Technology",
      size: 'h-64 sm:h-72 lg:h-80'
    },
    {
      id: 4,
      src: "https://readdy.ai/api/search-image?query=Fitness%20mobile%20app%20interface%20on%20smartphone%20showing%20workout%20tracking%2C%20exercise%20routines%2C%20health%20metrics%2C%20modern%20fitness%20app%20design%2C%20wellness%20technology%20platform%2C%20engaging%20UI%20design&width=800&height=600&seq=portfolio-fitness&orientation=landscape",
      title: "Fitness Tracker",
      category: "Health & Wellness",
      size: 'h-72 sm:h-80 lg:h-96'
    },
    {
      id: 5,
      src: "https://readdy.ai/api/search-image?query=Educational%20mobile%20app%20interface%20showing%20learning%20dashboard%2C%20course%20progress%2C%20interactive%20lessons%2C%20modern%20education%20technology%2C%20e-learning%20platform%20design%2C%20engaging%20educational%20UI&width=600&height=800&seq=portfolio-education&orientation=portrait",
      title: "Learning Platform",
      category: "Education Technology",
      size: 'h-64 sm:h-72 lg:h-80'
    },
    {
      id: 6,
      src: "https://readdy.ai/api/search-image?query=Travel%20mobile%20app%20interface%20showing%20destination%20search%2C%20booking%20features%2C%20trip%20planning%2C%20modern%20travel%20technology%2C%20tourism%20app%20design%2C%20clean%20travel%20platform%20UI&width=600&height=600&seq=portfolio-travel&orientation=squarish",
      title: "Travel Booking App",
      category: "Travel Technology",
      size: 'h-72 sm:h-80 lg:h-96'
    }
  ];

  const openModal = (index: number) => {
    setSelectedImage(projects[index].src);
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Our Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            A showcase of innovative mobile applications and digital solutions we've crafted for our clients
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${project.size}`}
              style={{ transitionDelay: `${index * 50}ms` }}
              onClick={() => openModal(index)}
            >
              <img
                src={project.src}
                alt={project.title}
                className="w-full h-full object-center object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-base md:text-lg font-bold mb-1">{project.title}</h3>
                <p className="text-sm text-gray-200">{project.category}</p>
              </div>

              <div className="absolute top-3 md:top-4 right-3 md:right-4 w-8 md:w-10 h-8 md:h-10 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-zoom-in-line text-white text-base md:text-lg"></i>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-6xl max-h-full w-full">
              <img
                src={selectedImage}
                alt="Portfolio project"
                className="max-w-full max-h-full object-contain rounded-lg mx-auto"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 md:top-4 right-2 md:right-4 w-8 md:w-10 h-8 md:h-10 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-lg md:text-xl"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
