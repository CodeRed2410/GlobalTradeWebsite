import React, { useEffect, useState } from 'react';
import { Menu, X, ChevronRight, MapPin, Phone, Mail, Ship, Truck, Snowflake, CheckCircle2, Star, Globe } from 'lucide-react';
import { business } from './config/business';
import cargoShip from './assets/cargo-ship.jpg.jpg';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleQuoteClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLearnMoreClick = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (!showSuccessModal) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') setShowSuccessModal(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showSuccessModal]);

  // Add custom styles for animations
  const styles = `
    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes pulse-scale {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }

    @keyframes bounce-in {
      0% {
        opacity: 0;
        transform: translateY(10px) scale(0.95);
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes shimmer {
      0% {
        background-position: -1000px 0;
      }
      100% {
        background-position: 1000px 0;
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-8px);
      }
    }

    .animate-slide-in-down {
      animation: slideInDown 0.6s ease-out;
    }

    .animate-slide-in-up {
      animation: slideInUp 0.6s ease-out;
    }

    .animate-fade-in {
      animation: fadeIn 0.6s ease-out;
    }

    .animate-bounce-in {
      animation: bounce-in 0.5s ease-out;
    }

    .hover-lift {
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .hover-lift:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
    }

    .hover-scale {
      transition: transform 0.3s ease;
    }

    .hover-scale:hover {
      transform: scale(1.05);
    }

    .hover-glow {
      transition: all 0.3s ease;
    }

    .hover-glow:hover {
      box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
    }

    .nav-link-animated {
      position: relative;
      overflow: hidden;
    }

    .nav-link-animated::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 0;
      height: 2px;
      background-color: #10b981;
      transition: width 0.3s ease;
    }

    .nav-link-animated:hover::after {
      width: 100%;
    }

    .button-hover {
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .button-hover::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: translate(-50%, -50%);
      transition: width 0.6s, height 0.6s;
    }

    .button-hover:hover::before {
      width: 300px;
      height: 300px;
    }

    .card-hover {
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
    }

    .card-hover:hover {
      transform: translateY(-12px) rotate(0.5deg);
    }

    .card-hover::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 0.75rem;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .input-focus {
      transition: all 0.3s ease;
    }

    .input-focus:focus {
      transform: scale(1.02);
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    }

    .trust-card-hover {
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .trust-card-hover:hover {
      transform: translateY(-6px);
      background-color: #f0fdf4;
      border-color: #10b981;
    }

    .icon-spin {
      transition: transform 0.3s ease;
    }

    .icon-spin:hover {
      transform: rotate(12deg) scale(1.1);
    }

    .ripple {
      position: relative;
      overflow: hidden;
    }

    .ripple::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(217, 119, 6, 0.3);
      transform: translate(-50%, -50%);
      transition: width 0.6s, height 0.6s;
      pointer-events: none;
    }

    .ripple:active::after {
      width: 200px;
      height: 200px;
    }

    .text-gradient-hover {
      background: linear-gradient(90deg, #10b981, #059669, #10b981);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transition: background-position 0.3s ease;
    }

    .text-gradient-hover:hover {
      background-position: 200% center;
    }

    .form-input {
      transition: all 0.3s ease;
      border-color: #cbd5e1;
    }

    .form-input:focus {
      border-color: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
      transform: scale(1.01);
    }

    .whatsapp-float {
      animation: none;
      position: fixed;
      bottom: max(20px, env(safe-area-inset-bottom));
      right: max(20px, env(safe-area-inset-right));
      z-index: 50;
    }

    @media (max-width: 640px) {
      .whatsapp-float {
        bottom: max(16px, env(safe-area-inset-bottom));
        right: max(16px, env(safe-area-inset-right));
        padding: 12px;
      }
    }

    @media (max-width: 768px) {
      .hover-lift:hover {
        transform: translateY(-4px);
      }
      
      .card-hover:hover {
        transform: translateY(-6px);
      }
    }

    /* Mobile-First Responsive Design */
    @media (max-width: 480px) {
      /* Header optimizations */
      header {
        padding: 0.75rem 0;
      }

      /* Button sizing for touch */
      button {
        min-height: 48px;
        min-width: 48px;
      }

      /* Hero section mobile */
      h1 {
        font-size: 1.875rem !important;
        line-height: 1.2 !important;
      }

      h2 {
        font-size: 1.5rem !important;
      }

      h3 {
        font-size: 1.125rem !important;
      }

      /* Form inputs larger for touch */
      input, select, textarea {
        font-size: 16px !important;
        min-height: 44px !important;
        padding: 12px !important;
      }

      /* Card spacing */
      .rounded-xl {
        border-radius: 12px !important;
      }

      /* Grid adjustments */
      .grid {
        gap: 12px !important;
      }

      /* Padding adjustments */
      section {
        padding: 2rem 1rem !important;
      }

      /* Contact card stacking */
      .flex-col.md\:flex-row {
        gap: 1.5rem !important;
      }

      /* Trust bar spacing */
      .grid.grid-cols-2.md\:grid-cols-4 {
        gap: 0.75rem !important;
      }

      /* Service cards single column */
      .grid.md\:grid-cols-2.lg\:grid-cols-4 {
        grid-template-columns: 1fr !important;
      }

      /* Product cards */
      .grid.md\:grid-cols-2.lg\:grid-cols-3 {
        grid-template-columns: 1fr !important;
      }

      /* Certification badges */
      .grid.grid-cols-2.md\:grid-cols-3.lg\:grid-cols-6 {
        grid-template-columns: 1fr 1fr !important;
        gap: 0.75rem !important;
      }

      /* Text sizing */
      p, a, label {
        font-size: 14px !important;
      }

      body {
        font-size: 14px !important;
      }

      /* Navigation padding */
      nav a {
        padding: 0.5rem 0.75rem !important;
      }
    }

    @media (min-width: 481px) and (max-width: 768px) {
      h1 {
        font-size: 2.25rem !important;
      }

      h2 {
        font-size: 1.875rem !important;
      }

      /* Tablet grid optimizations */
      .grid.md\:grid-cols-2.lg\:grid-cols-4 {
        grid-template-columns: repeat(2, 1fr) !important;
      }

      .grid.md\:grid-cols-2.lg\:grid-cols-3 {
        grid-template-columns: repeat(2, 1fr) !important;
      }

      /* Tablet form */
      input, select, textarea {
        font-size: 16px;
      }

      section {
        padding: 2.5rem 1.5rem !important;
      }
    }

    @media (min-width: 769px) and (max-width: 1024px) {
      /* iPad Pro / Large Tablets */
      section {
        padding: 3rem 2rem !important;
      }

      .grid.md\:grid-cols-2.lg\:grid-cols-4 {
        grid-template-columns: repeat(2, 1fr) !important;
      }

      .grid.md\:grid-cols-2.lg\:grid-cols-3 {
        grid-template-columns: repeat(3, 1fr) !important;
      }
    }

    @media (min-width: 1025px) {
      /* Desktop optimizations */
      section {
        padding: 4rem 2rem !important;
      }

      .max-w-7xl {
        max-width: 90rem !important;
      }

      .hover-lift:hover {
        transform: translateY(-8px);
      }

      .card-hover:hover {
        transform: translateY(-12px) rotate(0.5deg);
      }
    }

    /* Landscape mode optimization */
    @media (orientation: landscape) and (max-height: 600px) {
      section {
        padding: 1.5rem 1rem !important;
      }

      h1 {
        font-size: 1.5rem !important;
      }

      .hero-section {
        min-height: auto;
      }
    }

    /* Prevent zoom on input focus (iOS) */
    input, select, textarea {
      font-size: 16px;
    }

    /* Improve touch target sizes */
    a, button, input[type="submit"], input[type="button"] {
      min-height: 48px;
      min-width: 48px;
    }

    /* Remove tap highlight for better UX */
    button, a {
      -webkit-tap-highlight-color: transparent;
    }

    /* Smooth scrolling */
    html {
      scroll-behavior: smooth;
      overflow-x: hidden;
    }

    body, #root {
      max-width: 100%;
      overflow-x: hidden;
    }

    .grid > *, .flex > * {
      min-width: 0;
    }

    /* Prevent text selection on buttons */
    button {
      user-select: none;
      -webkit-user-select: none;
    }

    /* Fix sticky header on mobile */
    header {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }

    /* Optimize form inputs for all devices */
    input::placeholder, textarea::placeholder {
      color: #cbd5e1;
    }

    /* Improve select dropdown styling */
    select {
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23374151' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      padding-right: 36px;
    }

    /* Better focus states for accessibility */
    *:focus-visible {
      outline: 2px solid #10b981;
      outline-offset: 2px;
    }

    /* Mobile-friendly SVG icons */
    svg {
      width: auto;
      height: auto;
    }

    /* Optimize images for all devices */
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    /* Reduce motion for accessibility */
    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${business.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: 'New Website Enquiry',
          name: formData.name,
          email: formData.email,
          product: formData.product,
          message: formData.message
        })
      });

      if (!response.ok) throw new Error('Form submission failed');

      setFormData({ name: '', email: '', product: '', message: '' });
      setShowSuccessModal(true);
    } catch (error) {
      setSubmissionStatus({
        type: 'error',
        message: "Sorry, we couldn't send your enquiry. Please try again or contact us directly on WhatsApp."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-700">
      <style>{styles}</style>
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between sm:h-20">
            {/* Logo */}
            <div className="flex flex-shrink-0 items-center gap-2">
              <Ship className="h-6 w-6 text-emerald-700 sm:h-8 sm:w-8" />
              <span className="text-lg font-bold text-slate-900 sm:text-xl">GlobalTrade</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden gap-4 md:flex lg:gap-8">
              <a href="#about" className="nav-link-animated text-sm text-slate-600 lg:text-base">About</a>
              <a href="#services" className="nav-link-animated text-sm text-slate-600 lg:text-base">Services</a>
              <a href="#products" className="nav-link-animated text-sm text-slate-600 lg:text-base">Products</a>
              <a href="#contact" className="nav-link-animated text-sm text-slate-600 lg:text-base">Contact</a>
            </nav>

            {/* CTA Button Desktop */}
            <button onClick={handleQuoteClick} className="button-hover ripple hidden rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 md:block lg:px-6 lg:text-base">
              Get Quote
            </button>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2 -mr-2 touch-manipulation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 border-t border-slate-200 pt-4 space-y-3 animate-slide-in-down">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 nav-link-animated py-2 text-sm">About</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 nav-link-animated py-2 text-sm">Services</a>
              <a href="#products" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 nav-link-animated py-2 text-sm">Products</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 nav-link-animated py-2 text-sm">Contact</a>
              <button onClick={() => { setMobileMenuOpen(false); handleQuoteClick(); }} className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-medium button-hover ripple text-sm">
                Get Quote
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-emerald-900 py-12 text-white sm:py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%22100%22 height=%22100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M0 50 L100 50%22 stroke=%22white%22 stroke-width=%220.5%22 opacity=%220.1%22/%3E%3Cpath d=%22M50 0 L50 100%22 stroke=%22white%22 stroke-width=%220.5%22 opacity=%220.1%22/%3E%3C/svg%3E')] bg-repeat"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 lg:gap-12">
            <div className="animate-slide-in-down">
              <h1 className="mb-3 text-3xl font-bold leading-tight sm:mb-4 sm:text-4xl md:text-5xl lg:text-6xl">
                Global Import & Export Solutions
              </h1>
              <p className="mb-6 text-base text-emerald-100 sm:mb-8 sm:text-lg md:text-xl lg:text-2xl">
                Seamlessly connect your business with 50+ countries. Expert logistics, customs clearance, and cold chain management.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button onClick={handleQuoteClick} className="button-hover ripple flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600 sm:px-8 sm:text-base lg:text-lg">
                  Request a Quote <ChevronRight size={20} className="hidden sm:inline" />
                </button>
                <button onClick={handleLearnMoreClick} className="button-hover min-h-12 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900 sm:px-8 sm:text-base lg:text-lg">
                  Learn More
                </button>
              </div>
            </div>

            <div className="animate-slide-in-up flex overflow-hidden rounded-lg shadow-2xl hover-lift">
              <img src={cargoShip} alt="Cargo ship transporting international trade goods" className="h-72 w-full object-cover object-center sm:h-80 md:h-96 lg:min-h-[450px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-b border-slate-200 py-6 sm:py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
            <div className="text-center trust-card-hover p-2 sm:p-4 rounded-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-700 mb-1 hover-scale">25+</div>
              <p className="text-slate-600 text-xs sm:text-sm">Years in Business</p>
            </div>
            <div className="text-center trust-card-hover p-2 sm:p-4 rounded-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-700 mb-1 hover-scale">50+</div>
              <p className="text-slate-600 text-xs sm:text-sm">Countries Served</p>
            </div>
            <div className="text-center trust-card-hover p-2 sm:p-4 rounded-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-700 mb-1 hover-scale">10k+</div>
              <p className="text-slate-600 text-xs sm:text-sm">Annual Shipments</p>
            </div>
            <div className="text-center trust-card-hover p-2 sm:p-4 rounded-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-700 mb-1 hover-scale">ISO</div>
              <p className="text-slate-600 text-xs sm:text-sm">9001 Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-8 sm:py-12 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-4">Why Choose GlobalTrade?</h2>
            <p className="text-base sm:text-lg text-slate-600">Industry leaders since 1999</p>
          </div>

          <div className="space-y-3 sm:space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
            <p>
              With over 25 years of experience in international trade, GlobalTrade has established itself as a trusted partner for businesses looking to expand globally. We specialize in seamless logistics operations across Europe, Asia, Africa, and the Americas.
            </p>
            <p>
              Our commitment to compliance, sustainability, and customer satisfaction has earned us ISO 9001 certification and partnerships with leading freight forwarders, customs brokers, and logistics providers worldwide.
            </p>
            <p>
              Whether you're sourcing agricultural products, electronics, textiles, or pharmaceuticals, our dedicated team ensures every shipment is handled with precision and care from origin to destination.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section id="services" className="py-8 sm:py-12 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-4">Our Services</h2>
            <p className="text-base sm:text-lg text-slate-600">End-to-end trade solutions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Service Card 1 */}
            <div className="card-hover hover-glow rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
              onMouseEnter={() => setHoveredService(0)}
              onMouseLeave={() => setHoveredService(null)}>
              <Truck className="w-10 sm:w-12 h-10 sm:h-12 text-emerald-700 mb-3 sm:mb-4 icon-spin" />
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">Sourcing & Procurement</h3>
              <p className="text-sm sm:text-base text-slate-600">Direct supplier connections in 50+ countries. Quality verification, price negotiation, and bulk purchasing solutions.</p>
            </div>

            {/* Service Card 2 */}
            <div className="card-hover hover-glow rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
              onMouseEnter={() => setHoveredService(1)}
              onMouseLeave={() => setHoveredService(null)}>
              <Ship className="w-10 sm:w-12 h-10 sm:h-12 text-emerald-700 mb-3 sm:mb-4 icon-spin" />
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">Freight & Logistics</h3>
              <p className="text-sm sm:text-base text-slate-600">Ocean, air, and land freight options. Real-time tracking, consolidated shipments, and competitive rates.</p>
            </div>

            {/* Service Card 3 */}
            <div className="card-hover hover-glow rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
              onMouseEnter={() => setHoveredService(2)}
              onMouseLeave={() => setHoveredService(null)}>
              <Snowflake className="w-10 sm:w-12 h-10 sm:h-12 text-emerald-700 mb-3 sm:mb-4 icon-spin" />
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">Cold Chain Management</h3>
              <p className="text-sm sm:text-base text-slate-600">Temperature-controlled storage and transport for perishables, pharma, and sensitive products.</p>
            </div>

            {/* Service Card 4 */}
            <div className="card-hover hover-glow rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
              onMouseEnter={() => setHoveredService(3)}
              onMouseLeave={() => setHoveredService(null)}>
              <CheckCircle2 className="w-10 sm:w-12 h-10 sm:h-12 text-emerald-700 mb-3 sm:mb-4 icon-spin" />
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">Customs Clearance</h3>
              <p className="text-sm sm:text-base text-slate-600">Full customs documentation, tariff management, regulatory compliance, and document preparation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-8 sm:py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-4">Product Categories</h2>
            <p className="text-base sm:text-lg text-slate-600">Specializing in high-value imports and exports</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {['Agricultural Products', 'Electronics & Tech', 'Textiles & Garments', 'Pharmaceuticals', 'Industrial Equipment', 'Raw Materials'].map((product, idx) => (
              <div key={idx} className="card-hover hover-lift rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-6 text-center sm:p-8"
                onMouseEnter={() => setHoveredProduct(idx)}
                onMouseLeave={() => setHoveredProduct(null)}>
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 hover-scale">
                  <Globe className="w-7 sm:w-8 h-7 sm:h-8 text-white icon-spin" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">{product}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-8 sm:py-12 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2">Trusted by Industry Leaders</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
            {['ISO 9001', 'FDA Approved', 'IATA Member', 'AEO Status', 'Partner Badge', 'Certified'].map((cert, idx) => (
              <div key={idx} className="card-hover hover-lift rounded-lg border border-slate-200 bg-white p-4 text-center sm:p-6">
                <Star className="w-6 sm:w-8 h-6 sm:h-8 text-amber-500 mx-auto mb-2 icon-spin" />
                <p className="text-xs sm:text-sm font-medium text-slate-900">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Quote Section */}
      <section id="contact" className="py-8 sm:py-12 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-6 sm:mb-8">Get in Touch</h2>
              
              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                <div className="flex gap-3 sm:gap-4 card-hover p-3 rounded-lg transition">
                  <MapPin className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700 flex-shrink-0 mt-1 icon-spin" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">Headquarters</p>
                    <p className="text-slate-600 text-xs sm:text-sm"> Near Kothrud police station, Pune, India 411038</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 card-hover p-3 rounded-lg transition">
                  <Phone className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700 flex-shrink-0 mt-1 icon-spin" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">Phone</p>
                    <a href="tel:+91 8010642119" className="text-amber-600 hover:text-amber-700 font-medium nav-link-animated text-xs sm:text-sm break-all">
                      +91 8010642119
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 card-hover p-3 rounded-lg transition">
                  <Mail className="w-5 sm:w-6 h-5 sm:h-6 text-emerald-700 flex-shrink-0 mt-1 icon-spin" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">Email</p>
                    <a href={`mailto:${business.email}`} className="text-amber-600 hover:text-amber-700 font-medium nav-link-animated text-xs sm:text-sm break-all">
                      {business.email}
                    </a>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 mb-6 text-sm sm:text-base">Available 24/7 for urgent inquiries</p>

              {/* WhatsApp CTA Preview */}
              <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 sm:px-6 py-3 rounded-lg font-medium button-hover ripple text-sm sm:text-base">
                <span>💬</span> Chat on WhatsApp
              </a>
            </div>

            {/* Quote Form */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-7 md:p-9">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 sm:mb-6">Request a Quote</h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg form-input text-sm"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg form-input text-sm"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Product Category *</label>
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleFormChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg form-input bg-white text-sm"
                  >
                    <option value="">Select a category</option>
                    <option value="agricultural">Agricultural Products</option>
                    <option value="electronics">Electronics & Tech</option>
                    <option value="textiles">Textiles & Garments</option>
                    <option value="pharma">Pharmaceuticals</option>
                    <option value="equipment">Industrial Equipment</option>
                    <option value="materials">Raw Materials</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows="3"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-slate-300 rounded-lg form-input resize-none text-sm"
                    placeholder="Tell us about your shipping needs..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 sm:py-3 rounded-lg button-hover ripple text-sm sm:text-base"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
                </button>

                {submissionStatus?.type === 'error' && (
                  <p className="text-sm text-center text-red-600" role="status">
                    {submissionStatus.message}
                  </p>
                )}

                <p className="text-xs text-slate-500 text-center">
                  We'll respond within 24 hours with competitive pricing
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Ship className="w-5 sm:w-6 h-5 sm:h-6 text-amber-500" />
                <span className="font-bold text-white text-sm sm:text-base">GlobalTrade</span>
              </div>
              <p className="text-xs sm:text-sm">Connecting global businesses since 1999</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Services</h4>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                <li><a href="#" className="nav-link-animated text-slate-300">Sourcing</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Logistics</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Cold Chain</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Company</h4>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                <li><a href="#" className="nav-link-animated text-slate-300">About</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Partners</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Legal</h4>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                <li><a href="#" className="nav-link-animated text-slate-300">Privacy</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Terms</a></li>
                <li><a href="#" className="nav-link-animated text-slate-300">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-4">
            <p>&copy; 2024 GlobalTrade. All rights reserved. Devlpoed by OM Devlopers</p>
            <div className="flex gap-4 sm:gap-6">
              <a href="#" className="nav-link-animated text-slate-300">Twitter</a>
              <a href="#" className="nav-link-animated text-slate-300">LinkedIn</a>
              <a href="#" className="nav-link-animated text-slate-300">Instagram</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button - Static Position */}
      <a
        href={business.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-2xl whatsapp-float button-hover ripple z-50 flex items-center justify-center min-h-14 min-w-14"
        title="Chat with us on WhatsApp"
        aria-label="Open WhatsApp chat"
      >
        <span className="text-xl sm:text-2xl">💬</span>
      </a>

      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowSuccessModal(false);
        }}>
          <div className="w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto rounded-xl bg-white p-6 sm:p-8 text-center shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="success-modal-title" aria-describedby="success-modal-description">
            <h2 id="success-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">Enquiry Received!</h2>
            <p id="success-modal-description" className="text-slate-600 text-sm sm:text-base mb-6">Thank you for contacting us. We've received your enquiry and our team will contact you soon.</p>
            <button type="button" onClick={() => setShowSuccessModal(false)} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold button-hover ripple">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
