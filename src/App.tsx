/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Cloud, 
  Database, 
  Cpu, 
  CheckCircle2, 
  Globe2, 
  ArrowRight, 
  Menu, 
  X,
  ShieldCheck,
  Users,
  History,
  Search,
  Lightbulb,
  Wrench,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-tight text-ibm-black">
              Cloud Tech <span className="text-ibm-blue">International</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium hover:text-ibm-blue transition-colors">Services</a>
            <a href="#approach" className="text-sm font-medium hover:text-ibm-blue transition-colors">Approach</a>
            <a href="#about" className="text-sm font-medium hover:text-ibm-blue transition-colors">About</a>
            <button className="bg-ibm-blue text-white px-5 py-2 text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
              Get Started <ArrowRight size={16} />
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4"
          >
            <a href="#services" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#approach" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Approach</a>
            <a href="#about" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>About</a>
            <button className="w-full bg-ibm-blue text-white py-3 font-medium">Contact Us</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-ibm-black text-white">
    <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-l from-ibm-blue/40 to-transparent" />
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
      </svg>
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl lg:text-7xl font-light leading-tight mb-8">
          Engineering the <span className="font-semibold">Future</span> of Enterprise Tech.
        </h1>
        <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl">
          Cloud Tech International provides world-class Software Development, Cloud, Data, and AI solutions. 
          With a legacy of 5+ years and a 99.5% SLA, we turn complex challenges into competitive advantages.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-ibm-blue text-white px-8 py-4 text-lg font-medium hover:bg-blue-700 transition-all flex items-center gap-2">
            Explore Solutions <ArrowRight size={20} />
          </button>
          <button className="border border-white/30 text-white px-8 py-4 text-lg font-medium hover:bg-white/10 transition-all">
            View Case Studies
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Stats = () => (
  <section className="bg-ibm-gray py-16 border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: 'Years of Legacy', value: '5+', icon: <History className="text-ibm-blue" /> },
          { label: 'Happy Customers', value: '100+', icon: <Users className="text-ibm-blue" /> },
          { label: 'Global Presence', value: '6 Countries', icon: <Globe2 className="text-ibm-blue" /> },
          { label: 'Service SLA', value: '99.5%', icon: <ShieldCheck className="text-ibm-blue" /> },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center md:items-start"
          >
            <div className="mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold text-ibm-black mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: 'Software Development',
      desc: 'Custom enterprise applications built with modern frameworks and scalable architectures.',
      icon: <Code2 size={32} />,
      features: ['Web & Mobile', 'Microservices', 'Legacy Modernization']
    },
    {
      title: 'Cloud & DevOps',
      desc: 'Seamless cloud migration and automated CI/CD pipelines for maximum efficiency.',
      icon: <Cloud size={32} />,
      features: ['AWS/Azure/GCP', 'Kubernetes', 'Infrastructure as Code']
    },
    {
      title: 'Data Engineering',
      desc: 'Transforming raw data into actionable insights through robust data pipelines.',
      icon: <Database size={32} />,
      features: ['Data Warehousing', 'ETL Pipelines', 'Real-time Analytics']
    },
    {
      title: 'Artificial Intelligence',
      desc: 'Leveraging machine learning and generative AI to automate and innovate.',
      icon: <Cpu size={32} />,
      features: ['Predictive Models', 'NLP Solutions', 'Computer Vision']
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.2em] mb-4">What we do</h2>
          <h3 className="text-4xl font-light text-ibm-black max-w-2xl">
            Comprehensive technology services designed for <span className="font-semibold">modern enterprises</span>.
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 hover:bg-ibm-gray transition-colors group cursor-pointer">
              <div className="text-ibm-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-semibold mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-2">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs font-medium text-gray-500">
                    <CheckCircle2 size={12} className="text-ibm-blue" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { title: 'Assess', desc: 'We analyze your current infrastructure and business goals.', icon: <Search /> },
    { title: 'Recommend', desc: 'Strategic roadmap tailored to your specific needs.', icon: <Lightbulb /> },
    { title: 'Implement', desc: 'Agile execution with focus on quality and speed.', icon: <Wrench /> },
    { title: 'Maintain', desc: '24/7 support and continuous optimization.', icon: <BarChart3 /> },
  ];

  return (
    <section id="approach" className="py-24 bg-ibm-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.2em] mb-4">Our Approach</h2>
            <h3 className="text-4xl font-light mb-8">
              A proven methodology for <span className="font-semibold">sustainable success</span>.
            </h3>
            <p className="text-gray-400 mb-12 text-lg">
              We don't just build; we partner. Our four-step process ensures that every solution is aligned with your long-term vision.
            </p>
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-ibm-blue/20 flex items-center justify-center text-ibm-blue">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{step.title}</h4>
                    <p className="text-gray-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-ibm-blue/20 to-transparent border border-white/10 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl font-bold text-ibm-blue mb-4">99.5%</div>
                <div className="text-2xl font-light tracking-widest uppercase">SLA Guarantee</div>
                <div className="mt-8 text-gray-500 max-w-xs mx-auto text-sm">
                  Enterprise-grade reliability you can trust for your mission-critical operations.
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-ibm-blue" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-ibm-blue" />
          </div>
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-sm font-semibold text-ibm-blue uppercase tracking-[0.2em] mb-4">Global Footprint</h2>
        <h3 className="text-4xl font-light text-ibm-black">Serving clients across <span className="font-semibold">6 key regions</span>.</h3>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {[
          { name: 'USA', flag: '🇺🇸' },
          { name: 'UK', flag: '🇬🇧' },
          { name: 'France', flag: '🇫🇷' },
          { name: 'Italy', flag: '🇮🇹' },
          { name: 'Singapore', flag: '🇸🇬' },
          { name: 'India', flag: '🇮🇳' },
        ].map((country, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center p-6 bg-ibm-gray border border-transparent hover:border-ibm-blue/30 transition-all"
          >
            <span className="text-4xl mb-3">{country.flag}</span>
            <span className="font-medium text-ibm-black">{country.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-ibm-black text-white pt-20 pb-10 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="text-2xl font-bold mb-6">
            Cloud Tech <span className="text-ibm-blue">International</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Leading the way in enterprise digital transformation. Delivering excellence across Software, Cloud, Data, and AI.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-6 uppercase text-xs tracking-widest text-ibm-blue">Solutions</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Software Development</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cloud & DevOps</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Data Engineering</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Artificial Intelligence</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-6 uppercase text-xs tracking-widest text-ibm-blue">Company</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Approach</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-6 uppercase text-xs tracking-widest text-ibm-blue">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-4">Stay updated with the latest in tech.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-ibm-blue"
            />
            <button className="bg-ibm-blue px-4 py-2 hover:bg-blue-700 transition-colors">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 Cloud Tech International. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookie Settings</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-ibm-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Approach />
        <GlobalPresence />
        
        {/* CTA Section */}
        <section className="py-24 bg-ibm-blue text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-4xl font-light mb-8">Ready to accelerate your <span className="font-semibold">digital journey</span>?</h2>
            <p className="text-xl text-blue-100 mb-10">
              Join 100+ global enterprises that trust Cloud Tech International for their mission-critical technology needs.
            </p>
            <button className="bg-white text-ibm-blue px-10 py-4 text-lg font-semibold hover:bg-ibm-gray transition-all inline-flex items-center gap-2">
              Schedule a Consultation <ArrowRight size={20} />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
