import React from 'react';
import Icon from '../../../components/AppIcon';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "Header & Footer",
      description: "Header halaman yang rapi dengan format konsisten"
    },
    {
      id: 2,
      title: "Spasi Paragraf",
      description: "Jarak baris dan perataan paragraf yang sesuai"
    },
    {
      id: 3,
      title: "Konsistensi Font",
      description: "Gaya huruf seragam di seluruh dokumen"
    },
    {
      id: 4,
      title: "Format Tabel",
      description: "Tata letak tabel yang rapi dan profesional"
    },
    {
      id: 5,
      title: "Gaya Sitasi",
      description: "Format akademik seperti APA, MLA, Chicago, dan lainnya"
    },
    {
      id: 6,
      title: "Penomoran Halaman",
      description: "Penomoran halaman dan pemisah bagian yang konsisten"
    },
    {
      id: 7,
      title: "Bullet Point",
      description: "Daftar terstruktur dengan indentasi yang tepat"
    },
    {
      id: 8,
      title: "Penempatan Gambar",
      description: "Penempatan gambar dan caption yang profesional"
    },
    {
      id: 9,
      title: "Pengaturan Margin",
      description: "Pengaturan margin standar untuk tampilan profesional"
    },
    {
      id: 10,
      title: "Daftar Isi",
      description: "TOC otomatis dengan tautan yang benar"
    },
    {
      id: 11,
      title: "Daftar Referensi",
      description: "Bagian bibliografi dengan format yang sesuai"
    },
    {
      id: 12,
      title: "Pembersihan Dokumen",
      description: "Menghapus spasi berlebih dan kesalahan format"
    }
  ];

  return (
    <section id="services" className="py-16 bg-surface">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Layanan Lengkap Pemformatan Dokumen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami menangani semua aspek pemformatan dokumen agar file Anda terlihat
            profesional dan sesuai standar industri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map((service) => (
            <div
              key={service?.id}
              className="bg-white rounded-lg p-6 shadow-soft hover:shadow-floating transition-all duration-300 hover-lift"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="Check" size={16} color="var(--color-success)" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {service?.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {service?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Jaminan Layanan */}
        <div className="mt-12 bg-primary/5 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Icon name="Award" size={32} color="var(--color-primary)" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Garansi Kepuasan 100%
          </h3>
          <p className="text-muted-foreground">
            Tidak puas dengan hasil formatnya? Kami akan revisi secara gratis atau kembalikan uang Anda sepenuhnya.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
