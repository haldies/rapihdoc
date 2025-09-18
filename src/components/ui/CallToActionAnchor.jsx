import React, { useState, useEffect } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const CallToActionAnchor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSection, setCurrentSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show CTA after scrolling past hero section
      setIsVisible(scrollY > windowHeight * 0.5);
      
      // Determine current section for contextual messaging
      const sections = ['services', 'process', 'examples', 'pricing', 'faq'];
      const currentSectionId = sections?.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element?.getBoundingClientRect();
          return rect?.top <= 100 && rect?.bottom >= 100;
        }
        return false;
      });
      
      if (currentSectionId) {
        setCurrentSection(currentSectionId);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getContextualMessage = () => {
    switch (currentSection) {
      case 'services':
        return 'Start Formatting';
      case 'process':
        return 'Begin Process';
      case 'examples':
        return 'Get Results';
      case 'pricing':
        return 'Order Now';
      case 'faq':
        return 'Get Started';
      default:
        return 'Order Service';
    }
  };

  const handleCtaClick = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      const offsetTop = contactElement?.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
      <div className="flex flex-col items-end space-y-3">
        {/* Main CTA Button */}
        <Button
          variant="default"
          size="lg"
          onClick={handleCtaClick}
          className="shadow-floating hover:shadow-elevated transition-all duration-300 hover-scale"
          iconName="ArrowRight"
          iconPosition="right"
        >
          {getContextualMessage()}
        </Button>
        
        {/* WhatsApp Quick Contact */}
        <button
          onClick={() => window.open('https://wa.me/1234567890', '_blank')}
          className="w-12 h-12 bg-success hover:bg-success/90 text-white rounded-full shadow-floating hover:shadow-elevated transition-all duration-300 hover-scale flex items-center justify-center"
          aria-label="Contact via WhatsApp"
        >
          <Icon name="MessageCircle" size={20} />
        </button>
      </div>
    </div>
  );
};

export default CallToActionAnchor;