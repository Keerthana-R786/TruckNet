import React, { useState, useEffect, useRef } from 'react';
import { 
  Truck, 
  MapPin, 
  Users, 
  Calendar, 
  BarChart3, 
  Route,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Target
} from 'lucide-react';

const Learnmore: React.FC = () => {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const sections = document.querySelectorAll('.animate-on-scroll');
    sections.forEach(section => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  const features = [
    {
      icon: MapPin,
      title: 'Real-Time Tracking',
      description: 'Track your fleet in real-time with GPS precision and get instant updates on delivery status.'
    },
    {
      icon: Route,
      title: 'Smart Route Optimization',
      description: 'AI-powered route planning that reduces fuel costs and delivery times by up to 30%.'
    },
    {
      icon: Users,
      title: 'Driver Management',
      description: 'Comprehensive driver profiles, performance analytics, and communication tools in one platform.'
    },
    {
      icon: Calendar,
      title: 'Load Scheduling',
      description: 'Intelligent scheduling system that maximizes vehicle utilization and minimizes downtime.'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Advanced analytics and reporting tools to optimize your logistics operations.'
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security with full compliance tracking and automated reporting.'
    }
  ];

  const steps = [
    {
      number: 1,
      title: 'Book',
      description: 'Create and schedule shipments with our intuitive booking system'
    },
    {
      number: 2,
      title: 'Assign',
      description: 'Automatically assign optimal drivers and vehicles using AI matching'
    },
    {
      number: 3,
      title: 'Track',
      description: 'Monitor shipments in real-time with live GPS tracking and updates'
    },
    {
      number: 4,
      title: 'Deliver',
      description: 'Complete deliveries with digital proof and automated notifications'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="text-center space-y-8 animate-on-scroll" id="hero">
          <div className="flex justify-center mb-8">
            <div className={`relative transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="w-24 h-24 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-2xl shadow-cyan-500/25">
                <Truck className="w-12 h-12 text-slate-900 animate-bounce" style={{animationDelay: '1s'}} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
            </div>
          </div>
          
          <h1 className={`text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent transition-all duration-1000 delay-300 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            About TruckNet
          </h1>
          
          <p className={`text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Revolutionizing Logistics for a Smarter Tomorrow
          </p>
          
          <div className={`flex justify-center transition-all duration-1000 delay-700 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Project Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-on-scroll" id="about">
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                What is TruckNet?
              </h2>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                TruckNet is a comprehensive logistics management platform that leverages cutting-edge technology 
                to streamline your entire supply chain operation. From route optimization to real-time tracking, 
                we provide the tools you need to stay ahead in the competitive logistics industry.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { icon: Zap, title: 'Lightning Fast', desc: 'Process thousands of shipments with real-time updates' },
                { icon: Target, title: 'Precision Tracking', desc: 'GPS accuracy down to the meter for perfect delivery' },
                { icon: Clock, title: '24/7 Operations', desc: 'Round-the-clock monitoring and support systems' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{transitionDelay: `${index * 200}ms`}}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8 text-slate-900" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-cyan-400">{item.title}</h3>
                  <p className="text-slate-300">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-on-scroll" id="features">
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Powerful Features
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Discover the comprehensive suite of tools designed to transform your logistics operations
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`group relative bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-md border border-slate-700/30 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 ${isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{transitionDelay: `${index * 150}ms`}}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-emerald-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <feature.icon className="w-8 h-8 text-slate-900" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-on-scroll" id="how-it-works">
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible['how-it-works'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                How It Works
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Simple, streamlined process to get your logistics operations running smoothly
              </p>
            </div>

            <div className="relative">
              {/* Connection Lines */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 opacity-30"></div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`group relative text-center transition-all duration-1000 ${isVisible['how-it-works'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                    style={{transitionDelay: `${index * 200}ms`}}
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-cyan-500/25 group-hover:scale-110 group-hover:shadow-cyan-500/40 transition-all duration-300">
                        <span className="text-2xl font-bold text-slate-900">{step.number}</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-on-scroll" id="cta">
            <div className={`transition-all duration-1000 ${isVisible.cta ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Ready to Transform Your Logistics?
              </h2>
              <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
                Join thousands of logistics companies already using TruckNet to optimize their operations and boost profitability.
              </p>
              
              <div className="relative inline-block">
                <button className="group relative px-12 py-4 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full text-slate-900 font-bold text-lg hover:scale-105 transition-all duration-300 shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40">
                  <span className="relative z-10 flex items-center gap-3">
                    Get Started with TruckNet
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                </button>
              </div>

              <div className="mt-12 flex justify-center space-x-8 text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>Free Trial Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>No Setup Fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">
            © 2025 TruckNet. Revolutionizing logistics for a smarter tomorrow.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Learnmore;