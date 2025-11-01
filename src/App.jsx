import React, { useState, useEffect } from 'react';
import { Lock, Folder, Smartphone, Zap, Shield, Check, Menu, X, Download, ChevronRight } from 'lucide-react';

export default function LocknoteLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Load Urbanist font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Lock,
      title: "Military-Grade Encryption",
      description: "Your credentials are protected with industry-standard encryption algorithms."
    },
    {
      icon: Folder,
      title: "Organized Categories",
      description: "Sort your credentials into Personal, Social, Work, Banking, and Entertainment."
    },
    {
      icon: Smartphone,
      title: "Local Storage Only",
      description: "Your data never leaves your device. No cloud sync means maximum security."
    },
    {
      icon: Zap,
      title: "Quick Access",
      description: "Easily copy credentials when you need them without compromising security."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Add Credentials",
      description: "Input platform name, password, and categorize your credentials with optional notes."
    },
    {
      number: "2",
      title: "Organize & Secure",
      description: "Your data is encrypted and organized by categories for easy access."
    },
    {
      number: "3",
      title: "Access When Needed",
      description: "Quickly retrieve your credentials with copy functionality for easy use."
    },
    {
      number: "4",
      title: "Manage & Update",
      description: "Edit or delete credentials as your needs change over time."
    }
  ];

  const securityFeatures = [
    "No internet permission required",
    "No data collection or tracking",
    "Everything stays on your device",
    "No third-party sharing"
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Urbanist', sans-serif" }}>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-4' : 'bg-white/95 backdrop-blur-sm py-6'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <div className="w-8 h-8 rounded-lg bg-[#00ffd4] flex items-center justify-center">
                  <span className="text-black font-bold text-xl">✱</span>
                </div>
              </div>
              <span className="text-2xl font-extrabold text-gray-900">Lock-Note</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('security')} className="text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Security
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Download
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-gray-100 pt-4">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('security')} className="block w-full text-left text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Security
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection('download')} className="block w-full text-left text-gray-700 hover:text-[#00ffd4] font-semibold transition-colors">
                Download
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00ffd4] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#00ffd4] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Hero Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-block mb-6 px-4 py-2 bg-black text-[#00ffd4] rounded-full text-sm font-semibold shadow-lg">
                🔒 Your Privacy First
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
                Your Memory Is Great.
                <span className="block mt-2 text-gray-900">
                  But Lock-Note Is Better...
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
                Secure your passwords and credentials with military-grade encryption. All stored locally on your device for maximum privacy.
              </p>

              {/* App Badges */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group flex items-center justify-center space-x-3 bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
                <button className="group flex items-center justify-center space-x-3 bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs opacity-80">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 relative">
              <div className="relative max-w-sm mx-auto">
                {/* Decorative floating elements */}
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-[#00ffd4] rounded-3xl transform rotate-12 shadow-2xl animate-pulse opacity-40"></div>
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-black rounded-3xl transform -rotate-12 shadow-2xl animate-pulse opacity-40" style={{animationDelay: '0.5s'}}></div>
                
                {/* Main app preview */}
                <div className="relative bg-white border-8 border-gray-900 rounded-[3rem] shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-500">
                  <img 
                    src="/src/assets/locknote.png" 
                    alt="Lock-Note App Preview" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
              Secure Your <span className="text-[#00ffd4]">Digital Life</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              Everything you need to protect your credentials
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-10 h-10 text-[#00ffd4]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">{feature.description}</p>
                
                {/* Hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00ffd4] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Security Text */}
            <div className="flex-1">
              <h2 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Your Privacy Is
                <span className="block text-[#00ffd4]">Protected</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed font-medium">
                We believe your sensitive data should remain exactly that - yours. Lock-Note is built with privacy as the foundation.
              </p>

              <div className="space-y-5">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 group"
                  >
                    <div className="w-10 h-10 bg-[#00ffd4] rounded-full flex items-center justify-center flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300">
                      <Check className="w-6 h-6 text-black" strokeWidth={3} />
                    </div>
                    <span className="text-lg font-semibold text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-gray-50 rounded-2xl border-2 border-gray-200">
                <div className="flex items-start space-x-4">
                  <Shield className="w-8 h-8 text-[#00ffd4] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">100% Offline Security</h4>
                    <p className="text-gray-600 font-medium">Your credentials never touch the internet. Everything happens locally on your device for complete peace of mind.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Image */}
            <div className="flex-1 relative">
              <div className="relative max-w-md mx-auto">
                {/* Decorative elements */}
                <div className="absolute -top-6 -right-6 w-40 h-40 bg-[#00ffd4] rounded-full opacity-30 filter blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#00ffd4] rounded-full opacity-30 filter blur-2xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
                
                <div className="relative bg-white border-8 border-gray-900 rounded-[3rem] shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-500">
                  <img 
                    src="/src/assets/generate-password.png" 
                    alt="Generate Password Feature" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
              How It <span className="text-[#00ffd4]">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              Simple, secure, and straightforward
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center group"
              >
                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-1 bg-gradient-to-r from-[#00ffd4] to-[#00ffd4] transform translate-y-[-50%] z-0"></div>
                )}
                
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:scale-110 transition-all duration-300 relative">
                    <div className="absolute inset-2 bg-[#00ffd4] rounded-full flex items-center justify-center">
                      <span className="text-4xl font-extrabold text-black">{step.number}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-24 bg-black text-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#00ffd4] rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#00ffd4] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            Get Lock-Note Today
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Available on both iOS and Android. Free forever with no hidden costs.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group flex items-center justify-center space-x-3 bg-white text-black px-10 py-5 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-[#00ffd4]/50 transform hover:scale-105">
              <Download className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs opacity-70">Download on the</div>
                <div className="font-bold text-lg">App Store</div>
              </div>
              <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group flex items-center justify-center space-x-3 bg-[#00ffd4] text-black px-10 py-5 rounded-xl hover:bg-[#00e5c4] transition-all duration-300 shadow-2xl hover:shadow-[#00ffd4]/50 transform hover:scale-105">
              <Download className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs opacity-90">Get it on</div>
                <div className="font-bold text-lg">Google Play</div>
              </div>
              <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-[#00ffd4]" />
              <span className="font-medium">Free Forever</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-[#00ffd4]" />
              <span className="font-medium">100% Private</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                  <div className="w-6 h-6 bg-[#00ffd4] rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold">✱</span>
                  </div>
                </div>
                <span className="text-2xl font-extrabold">Lock-Note</span>
              </div>
              <p className="text-gray-400 leading-relaxed font-medium">Your security, our priority.</p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold text-lg mb-4">Product</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('features')} className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">Features</button></li>
                <li><button onClick={() => scrollToSection('security')} className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">Security</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">How It Works</button></li>
                <li><button onClick={() => scrollToSection('download')} className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">Download</button></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">FAQ</a></li>
                <li><a href="mailto:support@locknote.com" className="text-gray-400 hover:text-[#00ffd4] transition-colors font-medium">Contact Us</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-bold text-lg mb-4">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-4 font-medium">Get notified about updates and new features.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-[#00ffd4] transition-colors"
                />
                <button className="px-4 py-2 bg-[#00ffd4] text-black rounded-r-lg hover:bg-[#00e5c4] transition-all">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p className="font-medium">&copy; 2024 Lock-Note. All rights reserved. Your security, our priority.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}