
'use client';

import { useState } from 'react';

export default function FeedbackCategories() {
  const [selectedCategory, setSelectedCategory] = useState('general-feedback');

  const categories = [
    {
      id: 'general-feedback',
      title: 'General Feedback',
      description: 'Share your thoughts, suggestions, and ideas',
      icon: 'ri-chat-3-line',
      color: 'blue',
      features: ['Suggestions for improvement', 'Positive feedback', 'General observations', 'Ideas and recommendations']
    },
    {
      id: 'complaints',
      title: 'Complaints & Issues',
      description: 'Report problems and concerns that need attention',
      icon: 'ri-error-warning-line',
      color: 'red',
      features: ['Service issues', 'Technical problems', 'Process concerns', 'Quality complaints']
    },
    {
      id: 'collaboration',
      title: 'Team Collaboration',
      description: 'Discuss team dynamics and workflow improvements',
      icon: 'ri-team-line',
      color: 'green',
      features: ['Team communication', 'Workflow optimization', 'Collaboration tools', 'Project coordination']
    },
    {
      id: 'anonymous',
      title: 'Anonymous Feedback',
      description: 'Submit feedback confidentially without revealing identity',
      icon: 'ri-user-unfollow-line',
      color: 'purple',
      features: ['Confidential reporting', 'Safe space communication', 'Honest feedback', 'Protected identity']
    }
  ];

  const currentCategory = categories.find(cat => cat.id === selectedCategory);

  return (
    <section className="py-20 bg-gradient-to-b from-blue-900 to-slate-900">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6 font-serif">Choose Your Communication Type</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Select the most appropriate category for your feedback to ensure it reaches the right team members.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  selectedCategory === category.id
                    ? `bg-${category.color}-600/20 border-2 border-${category.color}-500`
                    : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center bg-${category.color}-500 rounded-full`}>
                      <i className={`${category.icon} text-white text-xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                  </div>
                  <div className={`w-4 h-4 rounded-full ${
                    selectedCategory === category.id ? `bg-${category.color}-500` : 'bg-white/30'
                  }`}></div>
                </div>
                
                <p className="text-gray-300 mb-4">{category.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {category.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className={`px-3 py-1 bg-${category.color}-600/30 text-${category.color}-300 rounded-full text-sm`}>
                      {feature}
                    </span>
                  ))}
                  {category.features.length > 2 && (
                    <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm">
                      +{category.features.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {currentCategory && (
            <div className="bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10">
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 flex items-center justify-center bg-${currentCategory.color}-500 rounded-full`}>
                    <i className={`${currentCategory.icon} text-white text-2xl`}></i>
                  </div>
                  <h3 className="text-3xl font-bold text-white font-serif">
                    {currentCategory.title}
                  </h3>
                </div>
                
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  {currentCategory.description}
                </p>
                
                <h4 className="text-xl font-semibold text-white mb-4">This category includes:</h4>
                <div className="space-y-3">
                  {currentCategory.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`w-2 h-2 bg-${currentCategory.color}-400 rounded-full flex-shrink-0`}></div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-information-line text-blue-400"></i>
                    </div>
                    <span className="text-blue-400 font-medium">Quick Tip</span>
                  </div>
                  <p className="text-gray-300 text-sm">
                    {currentCategory.id === 'anonymous' 
                      ? 'Your identity will be completely protected. No personal information will be stored or shared.'
                      : 'Providing detailed information helps us understand and address your feedback more effectively.'
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
