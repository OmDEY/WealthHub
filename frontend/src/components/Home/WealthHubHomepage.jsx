import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Shield, Zap, BarChart3, Mail, Check, X, Star, Menu, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WealthHubHomepage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const rotationRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Calculate rotation based on scroll for 3D effect
  const rotationAngle = (scrollY * 0.5) % 360;

  const mockData = [
    { month: 'Jan', income: 5000, expenses: 3500 },
    { month: 'Feb', income: 5200, expenses: 3800 },
    { month: 'Mar', income: 4800, expenses: 3200 },
    { month: 'Apr', income: 5500, expenses: 4100 },
    { month: 'May', income: 5300, expenses: 3900 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                WealthHub
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="hover:text-purple-400 transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('demo')} className="hover:text-purple-400 transition-colors">
                Demo
              </button>
              <button onClick={() => scrollToSection('pricing')} className="hover:text-purple-400 transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection('faq')} className="hover:text-purple-400 transition-colors">
                FAQ
              </button>
              <button onClick={() => navigate('/signup')} className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                Get Started
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md">
            <div className="px-4 py-4 space-y-4">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left hover:text-purple-400">
                Features
              </button>
              <button onClick={() => scrollToSection('demo')} className="block w-full text-left hover:text-purple-400">
                Demo
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left hover:text-purple-400">
                Pricing
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left hover:text-purple-400">
                FAQ
              </button>
              <button onClick={() => navigate('/signup')} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
              Your Money.
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Managed Smartly.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Stop wondering where your money goes. WealthHub automatically tracks, categorizes, and visualizes your finances.
            </p>
            <button onClick={() => navigate('/signup')} className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-2xl">
              Get Started Free
              <ChevronRight className="inline ml-2 w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-purple-400" />
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-black/30">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="text-red-400">Tired of forgetting</span> where your money goes?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            We read your expense emails and show where your money flows. No more manual entry, no more confusion.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-red-400 mb-3">Before WealthHub</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center"><X className="w-5 h-5 text-red-400 mr-3" />Manual expense tracking</li>
                  <li className="flex items-center"><X className="w-5 h-5 text-red-400 mr-3" />Scattered financial data</li>
                  <li className="flex items-center"><X className="w-5 h-5 text-red-400 mr-3" />No clear spending insights</li>
                  <li className="flex items-center"><X className="w-5 h-5 text-red-400 mr-3" />Hours of data entry</li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-400 mb-3">With WealthHub</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center"><Check className="w-5 h-5 text-green-400 mr-3" />Automatic email parsing</li>
                  <li className="flex items-center"><Check className="w-5 h-5 text-green-400 mr-3" />Unified financial dashboard</li>
                  <li className="flex items-center"><Check className="w-5 h-5 text-green-400 mr-3" />AI-powered insights</li>
                  <li className="flex items-center"><Check className="w-5 h-5 text-green-400 mr-3" />Zero manual work</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 360° Scroll Animation Section */}
      <section ref={rotationRef} className="py-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">Experience Financial Clarity</h2>
          
          <div className="relative h-80 flex items-center justify-center">
            <div 
              className="relative w-64 h-64 transition-transform duration-100 ease-out"
              style={{ transform: `rotateY(${rotationAngle}deg) rotateX(${Math.sin(rotationAngle * Math.PI / 180) * 10}deg)` }}
            >
              {/* 3D Piggy Bank Representation */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full shadow-2xl">
                <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-black/20 rounded-full"></div>
                <div className="absolute top-1/4 right-1/4 w-8 h-8 bg-black/20 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-16 h-8 bg-pink-300 rounded-full"></div>
                </div>
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-12 h-6 bg-gradient-to-r from-pink-300 to-purple-400 rounded-full"></div>
              </div>
              
              {/* Floating coins */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce delay-300"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-yellow-400 rounded-full animate-bounce delay-700"></div>
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-yellow-400 rounded-full animate-bounce delay-500"></div>
            </div>
          </div>
          
          <p className="text-lg text-gray-300 mt-8">
            Scroll to see your financial future take shape
          </p>
        </div>
      </section>

      {/* Visual Finance Demo */}
      <section id="demo" className="py-20 bg-black/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">See Your Money in Action</h2>
            <p className="text-xl text-gray-300">Real-time insights from your financial data</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mock Dashboard Card */}
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-semibold mb-4">Monthly Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Income</span>
                  <span className="text-green-400 font-bold text-xl">₹52,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Expenses</span>
                  <span className="text-red-400 font-bold text-xl">₹38,500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Savings</span>
                  <span className="text-purple-400 font-bold text-xl">₹13,500</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-purple-500 h-2 rounded-full" style={{width: '74%'}}></div>
                </div>
              </div>
            </div>

            {/* Mock Chart */}
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-semibold mb-4">Spending Trends</h3>
              <div className="relative h-40">
                {mockData.map((item, index) => (
                  <div key={item.month} className="absolute bottom-0 flex flex-col items-center" style={{left: `${index * 20}%`}}>
                    <div 
                      className="w-8 bg-gradient-to-t from-purple-600 to-pink-600 rounded-t mb-2"
                      style={{height: `${(item.expenses / 5000) * 120}px`}}
                    ></div>
                    <span className="text-xs text-gray-400">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why WealthHub */}
      <section id="features" className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose WealthHub?</h2>
            <p className="text-xl text-gray-300">Powerful features that make financial management effortless</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">1-Click Gmail Sync</h3>
              <p className="text-gray-400">Automatically import transactions from your email receipts</p>
            </div>
            
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Auto Categorization</h3>
              <p className="text-gray-400">AI-powered smart categorization of your expenses</p>
            </div>
            
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Visual Charts</h3>
              <p className="text-gray-400">Beautiful, interactive charts and insights</p>
            </div>
            
            <div className="text-center group hover:transform hover:scale-105 transition-all">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Privacy-Focused</h3>
              <p className="text-gray-400">Bank-level security with end-to-end encryption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="pricing" className="py-20 bg-black/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">WealthHub vs Others</h2>
            <p className="text-xl text-gray-300">See why thousands choose WealthHub</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl overflow-hidden">
              <thead className="bg-gradient-to-r from-purple-600 to-pink-600">
                <tr>
                  <th className="px-6 py-4 text-left">Feature</th>
                  <th className="px-6 py-4 text-center">Manual Excel</th>
                  <th className="px-6 py-4 text-center">Other Apps</th>
                  <th className="px-6 py-4 text-center bg-gradient-to-r from-purple-700 to-pink-700">WealthHub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-500/20">
                <tr>
                  <td className="px-6 py-4 font-medium">Email Integration</td>
                  <td className="px-6 py-4 text-center"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                  <td className="px-6 py-4 text-center"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                  <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">Auto Categorization</td>
                  <td className="px-6 py-4 text-center"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                  <td className="px-6 py-4 text-center">Limited</td>
                  <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">Real-time Sync</td>
                  <td className="px-6 py-4 text-center"><X className="w-5 h-5 text-red-400 mx-auto" /></td>
                  <td className="px-6 py-4 text-center">Delayed</td>
                  <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">Privacy Focus</td>
                  <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-green-400 mx-auto" /></td>
                  <td className="px-6 py-4 text-center">Limited</td>
                  <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-green-400 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-300">Join thousands of satisfied users</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl p-6 border border-purple-500/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-4">"Saved me hours every week! No more manual expense tracking."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm font-bold">J</span>
                </div>
                <div>
                  <p className="font-semibold">John Smith</p>
                  <p className="text-sm text-gray-400">Software Engineer</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl p-6 border border-purple-500/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-4">"Finally understand where my money goes. The insights are amazing!"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm font-bold">S</span>
                </div>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-gray-400">Marketing Manager</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-2xl p-6 border border-purple-500/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-4">"The email integration is a game-changer. Everything just works!"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm font-bold">M</span>
                </div>
                <div>
                  <p className="font-semibold">Mike Chen</p>
                  <p className="text-sm text-gray-400">Freelancer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-black/40">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300">Got questions? We've got answers.</p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                question: "Is my data safe?",
                answer: "Yes! We use bank-level encryption and never store your actual email passwords. We only read transaction receipts with your permission."
              },
              {
                question: "Can I manually add transactions?",
                answer: "Absolutely! While we focus on automation, you can always add, edit, or delete transactions manually for complete control."
              },
              {
                question: "Which email providers do you support?",
                answer: "We currently support Gmail with plans to add Outlook and other providers soon. Our AI works with receipts from all major merchants."
              },
              {
                question: "How accurate is the categorization?",
                answer: "Our AI is 95%+ accurate and learns from your corrections. You can always review and adjust categories as needed."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-purple-500/20">
                <h3 className="text-lg font-semibold mb-3 text-purple-300">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Take Control?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands who've already transformed their financial lives</p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl">
            Start Your Free Trial
            <ChevronRight className="inline ml-2 w-5 h-5" />
          </button>
          <p className="text-sm mt-4 opacity-75">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/60 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">W</span>
                </div>
                <span className="text-xl font-bold">WealthHub</span>
              </div>
              <p className="text-gray-400">Making financial management simple and secure for everyone.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 WealthHub. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WealthHubHomepage;