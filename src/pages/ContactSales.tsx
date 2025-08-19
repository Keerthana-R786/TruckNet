import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, Mail, User, MessageSquare } from 'lucide-react';

const ContactSales: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsLoading(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0E11] via-[#1A1D21] to-[#0B0E11] text-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#007BFF]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-60 h-60 bg-[#007BFF]/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          
          {/* Header Section */}
          <div className="text-center mb-12 mt-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Contact Sales
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed">
              Ready to transform your logistics operations? Get in touch with our sales team to discover how TruckNet can optimize your business.
            </p>
          </div>


          {/* Success Message */}
          {isSubmitted && (
            <div className="mb-8 p-6 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-2xl backdrop-blur-sm animate-fade-in">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
                <div>
                  <h3 className="text-lg font-semibold text-emerald-400">Message Sent Successfully!</h3>
                  <p className="text-gray-300 mt-1">Our sales team will get back to you within 24 hours.</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[#1A1D21]/80 to-[#0B0E11]/80 backdrop-blur-xl border border-gray-700/30 rounded-3xl p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Field */}
              <div className="relative">
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'name' || formData.name ? 'text-[#007BFF]' : 'text-gray-500'
                    }`} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={handleBlur}
                    required
                    className="w-full pl-12 pr-4 py-4 bg-[#0B0E11]/50 border border-gray-600/50 rounded-xl text-white placeholder-transparent focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-300"
                    placeholder="Your Name"
                  />
                  <label className={`absolute left-12 transition-all duration-300 pointer-events-none ${focusedField === 'name' || formData.name
                      ? 'top-2 text-xs text-[#007BFF] font-medium'
                      : 'top-1/2 transform -translate-y-1/2 text-gray-400'
                    }`}>
                    Your Name
                  </label>
                </div>
              </div>

              {/* Email Field */}
              <div className="relative">
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'email' || formData.email ? 'text-[#007BFF]' : 'text-gray-500'
                    }`} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={handleBlur}
                    required
                    className="w-full pl-12 pr-4 py-4 bg-[#0B0E11]/50 border border-gray-600/50 rounded-xl text-white placeholder-transparent focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-300"
                    placeholder="your.email@company.com"
                  />
                  <label className={`absolute left-12 transition-all duration-300 pointer-events-none ${focusedField === 'email' || formData.email
                      ? 'top-2 text-xs text-[#007BFF] font-medium'
                      : 'top-1/2 transform -translate-y-1/2 text-gray-400'
                    }`}>
                    Email Address
                  </label>
                </div>
              </div>

              {/* Message Field */}
              <div className="relative">
                <div className="relative">
                  <MessageSquare className={`absolute left-4 top-6 w-5 h-5 transition-colors duration-300 ${focusedField === 'message' || formData.message ? 'text-[#007BFF]' : 'text-gray-500'
                    }`} />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={handleBlur}
                    required
                    rows={6}
                    className="w-full pl-12 pr-4 py-4 bg-[#0B0E11]/50 border border-gray-600/50 rounded-xl text-white placeholder-transparent focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Tell us about your logistics needs..."
                  />
                  <label className={`absolute left-12 transition-all duration-300 pointer-events-none ${focusedField === 'message' || formData.message
                      ? 'top-2 text-xs text-[#007BFF] font-medium'
                      : 'top-6 text-gray-400'
                    }`}>
                    Message
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full py-4 px-8 bg-gradient-to-r from-[#007BFF] to-[#0056CC] rounded-xl font-semibold text-white shadow-lg shadow-[#007BFF]/25 hover:shadow-xl hover:shadow-cyan-500/30 hover:from-cyan-500 hover:to-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <span className="flex items-center justify-center gap-3">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-[#007BFF]/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </form>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-gray-700/30">
              <div className="text-center text-gray-400">
                <p className="text-sm">
                  Need immediate assistance? Call us at{' '}
                  <span className="text-[#007BFF] hover:text-cyan-400 transition-colors duration-300 cursor-pointer">
                    +91 1234567986
                  </span>
                </p>
                <p className="text-xs mt-2 opacity-75">
                  Our sales team is available Monday - Friday, 9 AM - 6 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style> {`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ContactSales;