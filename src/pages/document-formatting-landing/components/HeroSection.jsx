import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  const handleOrderClick = () => {
    window.open('https://forms.gle/ghjdp9kRB7ckXRjb7', '_blank');
  };

  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      const offsetTop = servicesElement?.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="bg-gradient-to-br from-primary/5 via-white to-accent/5 pt-20 pb-16">
      <div className="container-max section-padding">
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Badge */}
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Shield" size={16} />
            <span>Dipercaya oleh 10.000+ profesional di seluruh indonesia</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Jasa
            <span className="text-primary block">Pemformatan Dokumen Profesional</span>
          </h1>

          {/* Pricing Callout */}
          <div className="bg-white border-2 border-primary/20 rounded-2xl p-6 mb-8 shadow-soft">
            <div className="flex items-center justify-center space-x-4">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">Rp2.000</div>
                <div className="text-muted-foreground">per file</div>
              </div>
              <div className="w-px h-16 bg-border"></div>
              <div className="text-left">
                <div className="text-lg font-semibold text-foreground mb-1">Harga Tetap</div>
                <div className="text-sm text-muted-foreground">Tanpa biaya tersembunyi</div>
                <div className="text-sm text-muted-foreground">Pengiriman 24 jam</div>
              </div>
            </div>
          </div>

          {/* Value Proposition */}
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ubah dokumen Word yang berantakan menjadi file yang diformat secara profesional.
            Cocok untuk pelajar, profesional, dan bisnis yang menginginkan tampilan dokumen 
            yang rapi dan konsisten.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <Button
              variant="default"
              size="lg"
              onClick={handleOrderClick}
              iconName="FileText"
              iconPosition="left"
              className="hover-scale"
            >
              Pesan Sekarang - Rp2.000/file
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToServices}
              iconName="ArrowDown"
              iconPosition="right"
            >
              Lihat Layanan
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">24 jam</div>
              <div className="text-sm text-muted-foreground">Rata-rata Waktu Pengiriman</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">99,8%</div>
              <div className="text-sm text-muted-foreground">Tingkat Kepuasan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">10.000+</div>
              <div className="text-sm text-muted-foreground">Dokumen Telah Diformat</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
