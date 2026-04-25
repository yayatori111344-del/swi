
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="https://static.readdy.ai/image/5e895272af9edb42d1c5407b1dd45b74/a0e6e12472dc45f62d18e8af9365e924.png" 
              alt="Swiam Logo" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-300 mb-4 max-w-md">
              Leading creative app design company specializing in innovative mobile and web applications. We transform ideas into beautiful, functional digital experiences that captivate users and drive success.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 flex items-center justify-center bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
                <i className="ri-facebook-fill text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
                <i className="ri-instagram-line text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
                <i className="ri-twitter-fill text-white"></i>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/wildlife" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Mobile Apps</Link></li>
              <li><Link href="/culture" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Design Process</Link></li>
              <li><Link href="/stories" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Success Stories</Link></li>
              <li><Link href="/plan-safari" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">Share Your Feedback</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-blue-400"></i>
                </div>
                <span className="text-gray-300">+44 7707 952905</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-blue-400"></i>
                </div>
                <span className="text-gray-300">contact@swiam.app</span>
              </div>
            </div>
          </div>

          {/* Removed the map pin info */}

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            2025 Swiam Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors cursor-pointer">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-400 hover:text-blue-400 text-sm transition-colors cursor-pointer">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
