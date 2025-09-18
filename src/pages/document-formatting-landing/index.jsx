import React, { useEffect } from 'react';
import SectionNavigator from '../../components/ui/SectionNavigator';
import ScrollProgressIndicator from '../../components/ui/ScrollProgressIndicator';
import CallToActionAnchor from '../../components/ui/CallToActionAnchor';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import ExamplesSection from './components/ExamplesSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const DocumentFormattingLanding = () => {
  useEffect(() => {
    // Set page title and meta description
    document.title = 'Professional Document Formatting Service - $0.50/file | DocFormat Pro';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription?.setAttribute('content', 
        'Professional document formatting service at $0.50 per file. 24-hour delivery, unlimited revisions, money-back guarantee. Transform your Word documents into polished, professional files.'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional document formatting service at $0.50 per file. 24-hour delivery, unlimited revisions, money-back guarantee. Transform your Word documents into polished, professional files.';
      document.getElementsByTagName('head')?.[0]?.appendChild(meta);
    }

    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Document Formatting Service",
      "description": "Professional document formatting service for Word documents, academic papers, business reports, and legal documents.",
      "provider": {
        "@type": "Organization",
        "name": "DocFormat Pro",
        "url": "https://docformatpro.com"
      },
      "offers": {
        "@type": "Offer",
        "price": "0.50",
        "priceCurrency": "USD",
        "description": "Professional document formatting per file"
      },
      "serviceType": "Document Formatting",
      "areaServed": "Worldwide"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.getElementsByTagName('head')?.[0]?.appendChild(script);

    // Cleanup function
    return () => {
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript?.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <SectionNavigator />
      
      {/* Scroll Progress */}
      <ScrollProgressIndicator />
      
      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Services Section */}
        <ServicesSection />
        
        {/* Process Section */}
        <ProcessSection />
        
        {/* Examples Section */}
        <ExamplesSection />
        
        {/* Pricing Section */}
        <PricingSection />
        
        {/* FAQ Section */}
        <FAQSection />
        
        {/* Contact Section */}
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating CTA */}
      <CallToActionAnchor />
    </div>
  );
};

export default DocumentFormattingLanding;