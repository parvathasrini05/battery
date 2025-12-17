import React from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Zap, Shield, Droplets, 
  Clock, Instagram, Twitter, Star, Quote 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const brands = [
        { name: "EXIDE", color: "text-red-600" },
        { name: "AMARON", color: "text-slate-900" }, 
        { name: "LUMINOUS", color: "text-blue-700" },
        { name: "SF SONIC", color: "text-slate-800" },
        { name: "OKAYA", color: "text-red-700" },
        { name: "MICROTEK", color: "text-slate-900" }
    ];
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token'); // Check if token exists

    const handleCatalogClick = () => {
        if (isLoggedIn) {
            navigate('/catalog');
        } else {
            // Redirect to auth page if not logged in
            navigate('/auth'); 
        }
    };

    return (
        <div className="min-h-screen bg-white pt-20">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="relative px-4 pt-20 pb-32 overflow-hidden bg-gradient-to-b from-yellow-50/50 to-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2 space-y-8">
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
                            <button 
                onClick={handleCatalogClick}
                className="px-10 py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition hover:-translate-y-1 flex items-center gap-2"
            >
                Explore Catalog <ArrowRight size={20} />
            </button>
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

            {/* 2. REFINED & COMPACT INFINITE BRAND SLIDER */}
            <section className="py-10 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-50 via-yellow-50 to-orange-50 opacity-80">
                    <div className="absolute inset-0 opacity-10" 
                         style={{ backgroundImage: `radial-gradient(#f59e0b 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}>
                    </div>
                </div>

                <style>
                    {`
                        @keyframes marquee {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .animate-marquee-infinite {
                            display: flex;
                            width: max-content;
                            animation: marquee 35s linear infinite;
                        }
                        .group:hover .animate-marquee-infinite {
                            animation-play-state: paused;
                        }
                    `}
                </style>

                <div className="max-w-7xl mx-auto px-6 mb-8 text-center relative z-10">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.6em]">
                        Authorized Brand Dealer
                    </p>
                </div>

                <div className="relative flex overflow-hidden py-2">
                    <div className="animate-marquee-infinite items-center">
                        <BrandList brands={brands} />
                        <BrandList brands={brands} />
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

            {/* 4. CUSTOMER STORIES & IMPACT (Testimonials) */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                    <div className="absolute top-10 right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black text-slate-900 mb-4">What Our Customers Say</h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            From emergency roadside assistance to seamless home power backups, see how SunPower keeps the lights on.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <TestimonialCard 
                            name="Rajesh Kumar" role="Car Owner" rating={5}
                            image="https://randomuser.me/api/portraits/men/32.jpg"
                            title="Saved My Road Trip!"
                            text="My car battery died on the highway. I booked a replacement on SunPower, and they delivered an Exide battery in 45 mins. Lifesavers!"
                        />
                        <TestimonialCard 
                            name="Priya Sharma" role="Homeowner" rating={5}
                            image="https://randomuser.me/api/portraits/women/44.jpg"
                            title="Hassle-free Inverter Care"
                            text="I used to forget refilling my inverter water. Now I just book the 'Distilled Water Service' here, and their tech handles everything clean and fast."
                        />
                        <TestimonialCard 
                            name="Arun Vijay" role="Bike Enthusiast" rating={5}
                            image="https://randomuser.me/api/portraits/men/86.jpg"
                            title="Instant Warranty Claim"
                            text="My Amaron bike battery had an issue. Instead of fighting with dealers, I entered the serial number here, got approved, and got a replacement next day."
                        />
                    </div>
                </div>
            </section>

            {/* 5. Footer Section */}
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

// --- HELPER COMPONENTS ---

const BrandList = ({ brands }) => (
    <div className="flex items-center gap-32 px-16">
        {brands.map((brand, index) => (
            <BrandItem key={index} name={brand.name} color={brand.color} />
        ))}
    </div>
);

const BrandItem = ({ name, color }) => {
    const renderContent = () => {
        if (name === "AMARON") return <><span className="text-green-600">A</span>MARON</>;
        return name;
    };

    return (
        <div className="relative group/item cursor-pointer transition-all duration-500 hover:scale-125">
            <div className="absolute inset-0 bg-white/40 blur-2xl rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
            <span className={`text-5xl md:text-6xl font-black tracking-tighter relative z-10 drop-shadow-xl ${color} select-none`}>
                {renderContent()}
            </span>
            {name === "OKAYA" && <div className="h-1 bg-red-600 w-full rounded-full mt-1"></div>}
        </div>
    );
};

const TestimonialCard = ({ name, role, rating, image, title, text }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-lg hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-2 transition-all duration-500 relative group">
        <div className="absolute top-6 right-8 text-slate-100 group-hover:text-yellow-50 transition-colors">
            <Quote size={64} fill="currentColor" />
        </div>
        <div className="flex items-center gap-4 mb-6 relative z-10">
            <img src={image} alt={name} className="w-14 h-14 rounded-full border-2 border-white shadow-md" />
            <div>
                <h4 className="font-bold text-slate-900 text-lg">{name}</h4>
                <p className="text-slate-500 text-xs uppercase tracking-wider font-bold">{role}</p>
            </div>
        </div>
        <div className="flex gap-1 mb-4">
            {[...Array(rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
            ))}
        </div>
        <h3 className="font-bold text-xl text-slate-800 mb-3 group-hover:text-yellow-600 transition-colors">{title}</h3>
        <p className="text-slate-600 leading-relaxed relative z-10">{text}</p>
    </div>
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