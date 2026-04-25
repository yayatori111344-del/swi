
'use client';

import { useState } from 'react';

export default function CommunicationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    category: '',
    priority: '',
    subject: '',
    message: '',
    anonymous: false,
    followUp: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (formData.message.length > 500) {
      setSubmitStatus('Message exceeds 500 character limit. Please shorten your message.');
      setIsSubmitting(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('Thank you for your feedback! Your message has been received and will be reviewed by our team within 24 hours.');
      setFormData({ 
        name: '', email: '', department: '', category: '', priority: '', 
        subject: '', message: '', anonymous: false, followUp: false 
      });
    } catch (error) {
      setSubmitStatus('Sorry, there was an error submitting your feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="communication-form-section" className="py-20 bg-gradient-to-b from-slate-900 to-blue-900">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6 font-serif">Share Your Feedback</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your input helps us improve. Whether it's a suggestion, complaint, or general feedback, we value your perspective.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10">
          <form id="team-communication-form" onSubmit={handleSubmit} className="space-y-8">
            
            <div className="flex items-center gap-4 mb-6">
              <input
                type="checkbox"
                id="anonymous"
                name="anonymous"
                checked={formData.anonymous}
                onChange={handleInputChange}
                className="w-5 h-5 rounded border-white/20 bg-white/10 text-blue-600 focus:ring-blue-500 focus:ring-2"
              />
              <label htmlFor="anonymous" className="text-white font-medium text-lg">
                Submit anonymously (your identity will be protected)
              </label>
            </div>

            {!formData.anonymous && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-3 text-lg">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!formData.anonymous}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-3 text-lg">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required={!formData.anonymous}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                    placeholder="your.email@company.com"
                  />
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="department" className="block text-white font-medium mb-3 text-lg">
                  Department/Team
                </label>
                <div className="relative">
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Select department</option>
                    <option value="development" className="bg-slate-800">Development Team</option>
                    <option value="design" className="bg-slate-800">Design Team</option>
                    <option value="management" className="bg-slate-800">Management</option>
                    <option value="hr" className="bg-slate-800">Human Resources</option>
                    <option value="quality" className="bg-slate-800">Quality Assurance</option>
                    <option value="support" className="bg-slate-800">Customer Support</option>
                    <option value="general" className="bg-slate-800">General/All Teams</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="category" className="block text-white font-medium mb-3 text-lg">
                  Feedback Category
                </label>
                <div className="relative">
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Select category</option>
                    <option value="general-feedback" className="bg-slate-800">General Feedback</option>
                    <option value="complaint" className="bg-slate-800">Complaint</option>
                    <option value="suggestion" className="bg-slate-800">Suggestion</option>
                    <option value="collaboration" className="bg-slate-800">Team Collaboration</option>
                    <option value="process" className="bg-slate-800">Process Improvement</option>
                    <option value="technical" className="bg-slate-800">Technical Issue</option>
                    <option value="other" className="bg-slate-800">Other</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="priority" className="block text-white font-medium mb-3 text-lg">
                  Priority Level
                </label>
                <div className="relative">
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Select priority</option>
                    <option value="low" className="bg-slate-800">Low - General feedback</option>
                    <option value="medium" className="bg-slate-800">Medium - Needs attention</option>
                    <option value="high" className="bg-slate-800">High - Important issue</option>
                    <option value="urgent" className="bg-slate-800">Urgent - Critical problem</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-3 text-lg">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                  placeholder="Brief subject line"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-white font-medium mb-3 text-lg">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                maxLength={500}
                required
                rows={8}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-lg"
                placeholder="Share your detailed feedback, complaint, or suggestion here. Be specific about the issue and include any relevant details..."
              />
              <div className="text-right text-gray-400 text-sm mt-2">
                {formData.message.length}/500 characters
              </div>
            </div>

            {!formData.anonymous && (
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  id="followUp"
                  name="followUp"
                  checked={formData.followUp}
                  onChange={handleInputChange}
                  className="w-5 h-5 rounded border-white/20 bg-white/10 text-blue-600 focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="followUp" className="text-white font-medium text-lg">
                  I would like to receive follow-up communication about this feedback
                </label>
              </div>
            )}

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting Feedback...' : 'Submit Feedback'}
              </button>
            </div>

            {submitStatus && (
              <div className={`text-center p-4 rounded-xl ${
                submitStatus.includes('Thank you') 
                  ? 'bg-green-600/20 text-green-300 border border-green-500/30' 
                  : 'bg-red-600/20 text-red-300 border border-red-500/30'
              }`}>
                {submitStatus}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
