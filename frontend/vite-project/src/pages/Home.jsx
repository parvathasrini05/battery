import React from 'react';
import Navbar from '../components/Navbar';
import { ArrowRight, Zap, Shield, Droplets, Clock, MapPin, Phone, Mail, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-white pt-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-32 overflow-hidden bg-gradient-to-b from-yellow-50/50 to-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-yellow-100">
              <span className="flex h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></span>
              <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">Premium Battery Solutions</span>
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1]">
              Powering Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600">Journeys Daily.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
              Explore lead-acid batteries for all vehicles and inverters. From Amaron to Exide, we provide verified warranties and expert maintenance.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/catalog" className="px-10 py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition hover:-translate-y-1 flex items-center gap-2">
                Explore Catalog <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="px-10 py-5 bg-white text-gray-900 border-2 border-gray-200 rounded-2xl font-bold text-lg hover:border-yellow-400 transition">
                Book a Service
              </Link>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
             <div className="absolute -z-10 top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-20 animate-blob"></div>
             <img 
               src="https://images.unsplash.com/photo-1620939511593-39931759d611?auto=format&fit=crop&q=80&w=1000" 
               alt="SunPower Battery" 
               className="rounded-[2.5rem] shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700"
             />
          </div>
        </div>
      </section>

      {/* Interactive Flash Cards (Features) */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Core Shop Features</h2>
          <div className="h-1.5 w-24 bg-yellow-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FlashCard 
            icon={<Zap className="text-yellow-500" size={32} />} 
            title="Lead-Acid Expert" 
            desc="Specialized batteries for Cars, Bikes, and Inverters." 
          />
          <FlashCard 
            icon={<Shield className="text-blue-500" size={32} />} 
            title="Instant Claims" 
            desc="Claim warranty for dead batteries directly on our site." 
          />
          <FlashCard 
            icon={<Droplets className="text-cyan-500" size={32} />} 
            title="Water Refilling" 
            desc="Request professional distilled water refills easily." 
          />
          <FlashCard 
            icon={<Clock className="text-purple-500" size={32} />} 
            title="Quick Alerts" 
            desc="Automatic alerts before your warranty expires." 
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-2xl font-bold tracking-tighter">SUN<span className="text-yellow-500">POWER</span></span>
            <p className="text-gray-400">Leading the way in battery distribution and service excellence since 2010.</p>
            <div className="flex gap-4">
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Twitter size={20} />} />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/catalog" className="hover:text-yellow-500 transition">Product Catalog</Link></li>
              <li><Link to="/services" className="hover:text-yellow-500 transition">Service Requests</Link></li>
              <li><Link to="/warranty-check" className="hover:text-yellow-500 transition">Warranty Checker</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3"><MapPin size={18} className="text-yellow-500"/> 123 Battery St, Chennai, TN</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-yellow-500"/> +91 98765 43210</li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-yellow-500"/> support@sunpower.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Store Hours</h4>
            <ul className="space-y-4 text-gray-400">
              <li>Mon - Sat: 9:00 AM - 8:00 PM</li>
              <li>Sunday: 10:00 AM - 2:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-10 border-t border-gray-800 text-gray-500 text-sm">
          © 2025 SunPower Battery Shop. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

const FlashCard = ({ icon, title, desc }) => (
  <div className="p-8 bg-white border border-gray-100 rounded-[2rem] hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 hover:-translate-y-4 group">
    <div className="p-4 bg-gray-50 rounded-2xl w-fit mb-6 group-hover:bg-yellow-50 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const SocialIcon = ({ icon }) => (
  <div className="p-3 bg-gray-800 rounded-xl hover:bg-yellow-500 transition-colors cursor-pointer">
    {icon}
  </div>
);

export default Home;