import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExamplesSection = () => {
  const [activeExample, setActiveExample] = useState(0);

  const examples = [
    {
      id: 1,
      title: "Makalah Penelitian Akademik",
      category: "Akademik",
      beforeImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
      improvements: [
        "Format sitasi APA diterapkan",
        "Struktur heading konsisten",
        "Spasi paragraf diperbaiki",
        "Tabel diformat secara profesional"
      ]
    },
    {
      id: 2,
      title: "Laporan Bisnis",
      category: "Bisnis",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1554224154-26032fced8bd?w=600&h=400&fit=crop",
      improvements: [
        "Format ringkasan eksekutif",
        "Penyesuaian grafik dan diagram",
        "Gaya font konsisten",
        "Tata letak halaman profesional"
      ]
    },
    {
      id: 3,
      title: "Dokumen Hukum",
      category: "Hukum",
      beforeImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop",
      improvements: [
        "Mengikuti standar format hukum",
        "Struktur bagian dengan penomoran",
        "Pengaturan margin sesuai standar",
        "Blok tanda tangan rapi dan bersih"
      ]
    }
  ];

  return (
    <section id="examples" className="py-16 bg-surface">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contoh Sebelum & Sesudah
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Lihat transformasi luar biasa yang bisa kami lakukan pada dokumen Anda. 
            Dari tata letak berantakan menjadi tampilan profesional.
          </p>
        </div>

        {/* Kategori Contoh */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {examples?.map((example, index) => (
            <button
              key={example?.id}
              onClick={() => setActiveExample(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeExample === index
                  ? 'bg-primary text-white shadow-soft'
                  : 'bg-white text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {example?.category}
            </button>
          ))}
        </div>

        {/* Tampilan Aktif */}
        <div className="bg-white rounded-2xl p-8 shadow-soft">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {examples?.[activeExample]?.title}
            </h3>
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Icon name="Tag" size={16} />
              <span>{examples?.[activeExample]?.category}</span>
            </div>
          </div>

          {/* Perbandingan Sebelum/Sesudah */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Sebelum */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-error rounded-full"></div>
                <h4 className="text-lg font-semibold text-foreground">Sebelum</h4>
              </div>
              <div className="relative overflow-hidden rounded-lg border-2 border-error/20">
                <Image
                  src={examples?.[activeExample]?.beforeImage}
                  alt={`Sebelum diformat - ${examples?.[activeExample]?.title}`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-error/10 flex items-center justify-center">
                  <div className="bg-error/90 text-white px-4 py-2 rounded-lg font-medium">
                    Perlu Diformat
                  </div>
                </div>
              </div>
            </div>

            {/* Sesudah */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <h4 className="text-lg font-semibold text-foreground">Sesudah</h4>
              </div>
              <div className="relative overflow-hidden rounded-lg border-2 border-success/20">
                <Image
                  src={examples?.[activeExample]?.afterImage}
                  alt={`Setelah diformat - ${examples?.[activeExample]?.title}`}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-success/10 flex items-center justify-center">
                  <div className="bg-success/90 text-white px-4 py-2 rounded-lg font-medium">
                    Telah Diformat Profesional
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Daftar Perbaikan */}
          <div className="bg-success/5 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Icon name="CheckCircle" size={20} color="var(--color-success)" className="mr-2" />
              Perbaikan yang Dilakukan
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {examples?.[activeExample]?.improvements?.map((improvement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span className="text-muted-foreground">{improvement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistik Hasil */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center bg-white rounded-xl p-6 shadow-soft">
            <div className="text-3xl font-bold text-primary mb-2">95%</div>
            <div className="text-muted-foreground">Tingkat Akurasi Format</div>
          </div>
          <div className="text-center bg-white rounded-xl p-6 shadow-soft">
            <div className="text-3xl font-bold text-primary mb-2">24 jam</div>
            <div className="text-muted-foreground">Rata-rata Waktu Pengerjaan</div>
          </div>
          <div className="text-center bg-white rounded-xl p-6 shadow-soft">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-muted-foreground">Tingkat Kepuasan Klien</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamplesSection;
