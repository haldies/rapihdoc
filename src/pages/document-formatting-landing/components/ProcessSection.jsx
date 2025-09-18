import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProcessSection = () => {
  const processSteps = [
    {
      id: 1,
      icon: "Upload",
      title: "Unggah Dokumen Anda",
      description: "Unggah dokumen Word Anda melalui Google Form kami yang aman. Kami menerima file .doc, .docx, dan PDF hingga 50MB.",
      time: "1 menit"
    },
    {
      id: 2,
      icon: "Settings",
      title: "Pemformatan Profesional",
      description: "Tim ahli kami akan menerapkan format yang konsisten, memperbaiki masalah spasi, dan memastikan tampilan dokumen yang profesional.",
      time: "5-10 menit"
    },
    {
      id: 3,
      icon: "Download",
      title: "Terima Dokumen yang Sudah Diformat",
      description: "Dapatkan dokumen yang telah diformat secara profesional dikirimkan ke email Anda, lengkap dengan ringkasan perubahan yang dilakukan.",
      time: "Pengiriman instan"
    }
  ];

  const handleOrderClick = () => {
    window.open('https://forms.gle/sE1TyqiPLLqZEAHm9', '_blank');
  };

  return (
    <section id="process" className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Proses 3 Langkah Mudah
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Memformat dokumen secara profesional kini mudah dan cepat. 
            Berikut cara kerjanya:
          </p>
        </div>

        <div className="relative">
          {/* Langkah-Langkah Proses */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {processSteps?.map((step, index) => (
              <div key={step?.id} className="relative">
                {/* Garis Penghubung - Hanya Desktop */}
                {index < processSteps?.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 transform -translate-x-4 z-0"></div>
                )}
                
                <div className="relative bg-white border-2 border-primary/10 rounded-2xl p-8 text-center hover:border-primary/30 transition-all duration-300 hover-lift shadow-soft">
                  {/* Nomor Langkah */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step?.id}
                    </div>
                  </div>

                  {/* Ikon */}
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon name={step?.icon} size={32} color="var(--color-primary)" />
                  </div>

                  {/* Konten */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step?.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {step?.description}
                  </p>
                  
                  {/* Lencana Waktu */}
                  <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                    <Icon name="Clock" size={14} />
                    <span>{step?.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bagian CTA */}
          <div className="text-center bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Siap Memulai?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Bergabunglah dengan ribuan pelanggan yang puas dan mempercayakan kebutuhan pemformatan dokumen mereka kepada kami.
            </p>
            <Button
              variant="default"
              size="lg"
              onClick={handleOrderClick}
              iconName="ArrowRight"
              iconPosition="right"
              className="hover-scale"
            >
              Mulai Pesanan Sekarang
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
