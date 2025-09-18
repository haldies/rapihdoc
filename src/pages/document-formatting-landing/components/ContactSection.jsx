import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactSection = () => {
  const contactMethods = [
    {
      id: 1,
      icon: "Mail",
      title: "Dukungan via Email",
      description: "Bantuan melalui email",
      contact: "rapihdoc@gmail.com",
      action: "mailto:rapihdoc@gmail.com",
      color: "primary"
    },
    {
      id: 2,
      icon: "MessageCircle",
      title: "WhatsApp",
      description: "Bantuan cepat melalui chat",
      contact: "+62 851-5992-5340",
      action: "https://wa.me/6285159925340",
      color: "success"
    },
  ];

  const businessHours = [
    { day: "Senin - Jumat", hours: "09.00 - 18.00 WIB" },
    { day: "Sabtu", hours: "10.00 - 16.00 WIB" },
    { day: "Minggu", hours: "Tutup" }
  ];

  const handleOrderClick = () => {
    window.open('https://forms.gle/sE1TyqiPLLqZEAHm9', '_blank');
  };

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hubungi Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Siap membuat dokumen Anda tampil profesional? Hubungi kami sekarang
            atau langsung kirim pesanan Anda melalui formulir aman kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Metode Kontak */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Informasi Kontak
            </h3>
            
            <div className="space-y-6">
              {contactMethods?.map((method) => (
                <a
                  key={method?.id}
                  href={method?.action}
                  target={method?.action?.startsWith('http') ? '_blank' : '_self'}
                  rel={method?.action?.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="block bg-surface rounded-xl p-6 hover:bg-muted/30 transition-all duration-300 hover-lift"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      method?.color === 'primary' ? 'bg-primary/10' :
                      method?.color === 'success'? 'bg-success/10' : 'bg-accent/10'
                    }`}>
                      <Icon 
                        name={method?.icon} 
                        size={24} 
                        color={`var(--color-${method?.color})`} 
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {method?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {method?.description}
                      </p>
                      <p className="text-primary font-medium">
                        {method?.contact}
                      </p>
                    </div>
                    <Icon name="ExternalLink" size={16} color="var(--color-muted-foreground)" />
                  </div>
                </a>
              ))}
            </div>

            {/* Jam Operasional */}
            <div className="bg-surface rounded-xl p-6">
              <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Clock" size={20} className="mr-2" />
                Jam Operasional
              </h4>
              <div className="space-y-3">
                {businessHours?.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-muted-foreground">{schedule?.day}</span>
                    <span className="text-foreground font-medium">{schedule?.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Kirim Pesanan Anda
            </h3>

            {/* CTA Order */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 text-center border-2 border-primary/20">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Icon name="FileText" size={32} color="var(--color-primary)" />
              </div>
              
              <h4 className="text-xl font-bold text-foreground mb-3">
                Siap Format Dokumen Anda?
              </h4>
              <p className="text-muted-foreground mb-6">
                Klik tombol di bawah untuk mengisi formulir pesanan dan unggah dokumen Anda. 
                Konfirmasi akan dikirim ke email Anda dalam beberapa menit.
              </p>
              
              <Button
                variant="default"
                size="lg"
                onClick={handleOrderClick}
                iconName="ArrowRight"
                iconPosition="right"
                className="hover-scale mb-4"
                fullWidth
              >
                Kirim Pesanan Sekarang - Rp 2000/file
              </Button>
              
              <div className="text-sm text-muted-foreground">
                Pembayaran aman • Pengiriman 24 jam • Garansi uang kembali
              </div>
            </div>

            {/* Jaminan Layanan */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">
                Jaminan Layanan Kami
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Shield" size={16} color="var(--color-success)" />
                  <span className="text-muted-foreground">Penanganan file 100% aman</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Clock" size={16} color="var(--color-success)" />
                  <span className="text-muted-foreground">Garansi pengiriman 24 jam</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="RefreshCw" size={16} color="var(--color-success)" />
                  <span className="text-muted-foreground">Revisi tak terbatas disertakan</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Award" size={16} color="var(--color-success)" />
                  <span className="text-muted-foreground">Garansi kepuasan atau uang kembali</span>
                </div>
              </div>
            </div>

            {/* Pemberitahuan Privasi */}
            <div className="bg-muted/30 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <Icon name="Lock" size={20} color="var(--color-primary)" className="mt-0.5" />
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Privasi & Keamanan</h5>
                  <p className="text-sm text-muted-foreground">
                    Dokumen Anda ditangani dengan kerahasiaan penuh. Kami menggunakan enkripsi SSL 
                    untuk semua transfer dan akan menghapus file secara permanen setelah 30 hari.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
