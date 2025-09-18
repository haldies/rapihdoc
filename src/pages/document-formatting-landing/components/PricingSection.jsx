import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PricingSection = () => {
  const pricingFeatures = [
    {
      id: 1,
      feature: "Pemformatan profesional",
      included: true
    },
    {
      id: 2,
      feature: "Pengiriman dalam 24 jam",
      included: true
    },
    {
      id: 3,
      feature: "Revisi tanpa batas",
      included: true
    },
    {
      id: 4,
      feature: "Jaminan kualitas",
      included: true
    },
    {
      id: 5,
      feature: "Penanganan file yang aman",
      included: true
    },
    {
      id: 6,
      feature: "Dukungan via email",
      included: true
    }
  ];

  const additionalServices = [
    {
      id: 1,
      service: "Pengiriman kilat (1 menit)",
      price: "+Rp2.000"
    },
    {
      id: 2,
      service: "Tabel & grafik kompleks",
      price: "+Rp5.000"
    },
    {
      id: 3,
      service: "Gaya sitasi khusus",
      price: "+Rp5.000"
    }
  ];

  const handleOrderClick = () => {
    window.open('https://forms.gle/sE1TyqiPLLqZEAHm9', '_blank');
  };

  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Harga Sederhana & Transparan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tanpa biaya tersembunyi. Tanpa kejutan. Hanya layanan pemformatan dokumen profesional 
            dengan harga flat yang terjangkau.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Kartu Harga Utama */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 mb-8 border-2 border-primary/20">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Icon name="Star" size={16} />
                <span>Paling Populer</span>
              </div>
              
              <div className="text-6xl font-bold text-primary mb-2">Rp2.000</div>
              <div className="text-xl text-muted-foreground mb-4">per dokumen</div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 inline-block">
                <div className="text-sm text-muted-foreground">Contoh perhitungan:</div>
                <div className="text-lg font-semibold text-foreground">
                  5 dokumen = Rp10.000 total
                </div>
              </div>
            </div>

            {/* Daftar Fitur */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {pricingFeatures?.map((item) => (
                <div key={item?.id} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="var(--color-success)" />
                  </div>
                  <span className="text-foreground">{item?.feature}</span>
                </div>
              ))}
            </div>

            {/* Tombol CTA */}
            <div className="text-center">
              <Button
                variant="default"
                size="xl"
                onClick={handleOrderClick}
                iconName="ArrowRight"
                iconPosition="right"
                className="hover-scale"
              >
                Pesan Sekarang - Rp2.000/dokumen
              </Button>
            </div>
          </div>

         
          {/* Metode Pembayaran */}
          <div className="text-center mt-8">
            <div className="text-sm text-muted-foreground mb-4">Metode pembayaran yang aman:</div>
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="CreditCard" size={20} />
                <span>Qris</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Smartphone" size={20} />
                <span>Transfer Bank</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Smartphone" size={20} />
                <span>E-wallet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
