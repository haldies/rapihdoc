import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const SectionNavigator = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigationItems = [
    { id: 'services', label: 'Layanan', href: '#services' },
    { id: 'process', label: 'Proses', href: '#process' },
    { id: 'examples', label: 'Contoh', href: '#examples' },
    { id: 'faq', label: 'FAQ', href: '#faq' },

  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sections = navigationItems?.map(item => item?.id);
      const currentSection = sections?.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element?.getBoundingClientRect();
          return rect?.top <= 100 && rect?.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href, id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element?.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-soft' : 'bg-white'
        }`}>
        <div className="container-max section-padding">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="FileText" size={20} color="white" />
                </div>
                <span className="text-xl font-semibold text-foreground">
                  RapihDoC Pro
                </span>
              </div>
            </div>

            {/* Navigasi Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems?.map((item) => (
                <button
                  key={item?.id}
                  onClick={() => handleNavClick(item?.href, item?.id)}
                  className={`text-sm font-medium transition-colors duration-150 hover:text-primary ${activeSection === item?.id
                      ? 'text-primary border-b-2 border-primary pb-1' : 'text-muted-foreground'
                    }`}
                >
                  {item?.label}
                </button>
              ))}
            </div>

            {/* Tombol CTA - Desktop */}
            <div className="hidden md:block">
              <Button
                variant="default"
                onClick={() => handleNavClick('#contact', 'contact')}
                className="hover-scale"
              >
                Mulai Sekarang
              </Button>
            </div>

            {/* Tombol Menu Mobile */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150"
                aria-label="Toggle mobile menu"
              >
                <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={toggleMobileMenu} />
          <div className="fixed top-16 left-0 right-0 bg-white border-b shadow-floating">
            <div className="section-padding py-4">
              <div className="flex flex-col space-y-4">
                {navigationItems?.map((item) => (
                  <button
                    key={item?.id}
                    onClick={() => handleNavClick(item?.href, item?.id)}
                    className={`text-left py-2 px-3 rounded-md text-base font-medium transition-colors duration-150 ${activeSection === item?.id
                        ? 'text-primary bg-primary/5' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                  >
                    {item?.label}
                  </button>
                ))}
                <div className="pt-4 border-t">
                  <Button
                    variant="default"
                    fullWidth
                    onClick={() => handleNavClick('#contact', 'contact')}
                  >
                    Mulai Sekarang
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SectionNavigator;
