
'use client';

import { useEffect, useState } from 'react';

interface AdventureStoriesProps {
  isActive: boolean;
}

export default function AdventureStories({ isActive }: AdventureStoriesProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsVisible(true), 200);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const stories = [
    {
      id: 1,
      title: "FinTech Revolution Success",
      author: "Sarah Johnson",
      date: "March 2024",
      excerpt: "Swiam Ltd transformed our traditional banking approach with an innovative mobile app that increased user engagement by 300%. The seamless UX design and robust security features exceeded all expectations.",
      image: "https://readdy.ai/api/search-image?query=Successful%20fintech%20mobile%20app%20interface%20on%20smartphone%20showing%20banking%20dashboard%20with%20charts%20and%20financial%20data%2C%20modern%20clean%20design%2C%20professional%20business%20success%2C%20digital%20banking%20innovation%2C%20happy%20user%20experience&width=600&height=400&seq=fintech-success&orientation=landscape",
      readTime: "5 min read",
      category: "FinTech"
    },
    {
      id: 2,
      title: "Healthcare App Transformation",
      author: "Dr. Michael Chen",
      date: "January 2024",
      excerpt: "Our healthcare platform designed by Swiam Ltd revolutionized patient care. The intuitive interface and comprehensive features improved patient satisfaction scores by 85% within six months.",
      image: "https://readdy.ai/api/search-image?query=Healthcare%20mobile%20app%20success%20story%20showing%20patient%20dashboard%20with%20medical%20appointments%20and%20health%20tracking%2C%20professional%20medical%20technology%2C%20successful%20digital%20health%20solution%2C%20clean%20app%20interface%20design&width=600&height=400&seq=healthcare-success&orientation=landscape",
      readTime: "8 min read",
      category: "Healthcare"
    },
    {
      id: 3,
      title: "E-commerce Platform Growth",
      author: "Emma Rodriguez",
      date: "February 2024",
      excerpt: "Swiam Ltd's e-commerce app design boosted our online sales by 250%. The user-friendly shopping experience and innovative features created a loyal customer base that keeps growing.",
      image: "https://readdy.ai/api/search-image?query=E-commerce%20mobile%20app%20success%20showing%20shopping%20interface%20with%20products%20and%20cart%2C%20successful%20online%20retail%20platform%2C%20modern%20shopping%20app%20design%2C%20business%20growth%20through%20mobile%20commerce&width=600&height=400&seq=ecommerce-success&orientation=landscape",
      readTime: "6 min read",
      category: "E-commerce"
    }
  ];

  return (
    <section id="client-success" className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Client Success Stories
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Real results from real clients who experienced the power of innovative app design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stories.map((story, index) => (
            <div
              key={story.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 md:h-64 object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {story.category}
                  </span>
                </div>
              </div>

              <div className="p-5 md:p-6">
                <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                  <span className="flex-shrink-0">{story.author}</span>
                  <span className="flex-shrink-0">{story.readTime}</span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {story.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">
                  {story.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 flex-shrink-0">{story.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
