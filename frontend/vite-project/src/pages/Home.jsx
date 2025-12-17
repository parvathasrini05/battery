import React from 'react';
import Navbar from '../components/Navbar';
import { ArrowRight, Zap, Shield, Droplets, Clock, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-white pt-20">
      <Navbar />

      {/* 1. Hero Section */}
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
             <img 
               src="https://images.unsplash.com/photo-1620939511593-39931759d611?auto=format&fit=crop&q=80&w=800" 
               alt="SunPower Battery" 
               className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
             />
          </div>
        </div>
      </section>

      {/* 2. Battery Brands Slider */}
      <section className="py-16 bg-slate-50 overflow-hidden border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">Authorized Dealer of Global Brands</p>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <BrandItem name="EXIDE" />
            <BrandItem name="AMARON" />
            <BrandItem name="LUMINOUS" />
            <BrandItem name="SF SONIC" />
            <BrandItem name="OKAYA" />
            <BrandItem name="MICROTEK" />
          </div>
        </div>
      </section>

      {/* 3. Core Shop Features */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-slate-900">Core Shop Features</h2>
          <div className="w-24 h-1.5 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard icon={<Zap size={32} />} title="Lead-Acid Expert" desc="Specialized batteries for Cars, Bikes, and Inverters." color="border-yellow-400" bgColor="bg-yellow-50" iconColor="text-yellow-600" />
          <FeatureCard icon={<Shield size={32} />} title="Instant Claims" desc="Claim warranty for dead batteries directly on our site." color="border-blue-400" bgColor="bg-blue-50" iconColor="text-blue-600" />
          <FeatureCard icon={<Droplets size={32} />} title="Water Refilling" desc="Request professional distilled water refills easily." color="border-cyan-400" bgColor="bg-cyan-50" iconColor="text-cyan-600" />
          <FeatureCard icon={<Clock size={32} />} title="Quick Alerts" desc="Automatic alerts before your warranty expires." color="border-purple-400" bgColor="bg-purple-50" iconColor="text-purple-600" />
        </div>
      </section>

      {/* 4. Footer Section */}
      <footer className="bg-slate-950 text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 border-b border-slate-800 pb-16">
          <div className="space-y-4">
            <span className="text-2xl font-bold">SUN<span className="text-yellow-500">POWER</span></span>
            <p className="text-slate-400">Leading the way in battery distribution and service excellence since 2010.</p>
            <div className="flex gap-4">
               <Instagram className="hover:text-yellow-500 cursor-pointer transition" />
               <Twitter className="hover:text-yellow-500 cursor-pointer transition" />
            </div>
          </div>
          <FooterCol title="Quick Links" items={['Product Catalog', 'Service Requests', 'Warranty Checker']} />
          <FooterCol title="Contact Us" items={['123 Battery St, Chennai, TN', '+91 98765 43210', 'support@sunpower.com']} />
          <div className="space-y-4">
            <h4 className="font-bold text-yellow-500">Store Hours</h4>
            <p className="text-slate-400 text-sm">Mon - Sat: 9:00 AM - 8:00 PM</p>
            <p className="text-slate-400 text-sm">Sunday: 10:00 AM - 2:00 PM</p>
          </div>
        </div>
        <div className="text-center text-slate-600 text-sm pt-4">© 2025 SunPower Battery Shop. All Rights Reserved.</div>
      </footer>
    </div>
  );
};

// Helper Components
const BrandItem = ({ name }) => (
  <span className="text-3xl font-black text-slate-400 hover:text-slate-900 cursor-default transition">{name}</span>
);

const FeatureCard = ({ icon, title, desc, color, bgColor, iconColor }) => (
  <div className={`p-10 rounded-[2.5rem] border-2 ${color} ${bgColor} hover:scale-105 transition-all duration-500 shadow-xl group`}>
    <div className={`mb-6 ${iconColor} group-hover:scale-110 transition`}>{icon}</div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-600 font-medium">{desc}</p>
  </div>
);

const FooterCol = ({ title, items }) => (
  <div className="space-y-4">
    <h4 className="font-bold text-yellow-500">{title}</h4>
    {items.map(i => (
      <p key={i} className="text-slate-400 text-sm hover:text-yellow-500 cursor-pointer transition">{i}</p>
    ))}
  </div>
);

export default Home;