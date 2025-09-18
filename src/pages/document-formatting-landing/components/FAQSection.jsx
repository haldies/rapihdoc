import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      id: 1,
      question: "Format file apa saja yang diterima?",
      answer: `Kami menerima dokumen Microsoft Word (.doc, .docx), file PDF, dan Google Docs. Ukuran file maksimal 10MB. Jika Anda memiliki format lain, silakan hubungi kami dan kami akan beri tahu apakah kami bisa memprosesnya.`
    },
    {
      id: 2,
      question: "Berapa lama proses pemformatan?",
      answer: `Waktu pengerjaan standar adalah 5-10 menit atau kurang. Sebagian besar dokumen selesai dalam 2-5 menit tergantung kompleksitas.`
    },
    {
      id: 3,
      question: "Bagaimana jika saya tidak puas dengan hasilnya?",
      answer: `Kami memberikan revisi tanpa batas hingga Anda benar-benar puas. Jika kami tidak dapat memenuhi harapan Anda, kami memberikan jaminan uang kembali 100% dalam waktu 7 hari setelah pengiriman.`
    },
    {
      id: 4,
      question: "Apakah dokumen saya aman dan rahasia?",
      answer: `Tentu saja. Kami menggunakan protokol transfer file yang aman dan tidak pernah membagikan dokumen Anda kepada pihak ketiga. Semua file akan dihapus secara permanen dari kami setelah 30 hari, kecuali Anda meminta sebaliknya.`
    },
    {
      id: 5,
      question: "Standar pemformatan apa yang digunakan?",
      answer: `Kami mengikuti panduan format standar seperti APA, MLA, Chicago, Harvard, dan format bisnis. Kami juga dapat menyesuaikan dengan panduan gaya khusus yang Anda berikan.`
    },
    {
      id: 6,
      question: "Apakah ada diskon untuk pesanan banyak?",
      answer: `Untuk pemesanan 20 dokumen atau lebih, silakan hubungi kami langsung untuk mendapatkan harga khusus. Kami menawarkan tarif kompetitif untuk proyek pemformatan massal dan kemitraan berkelanjutan.`
    },
    {
      id: 7,
      question: "Bagaimana cara memesan?",
      answer: `Cukup klik tombol 'Pesan Sekarang' untuk membuka Google Form kami. Unggah dokumen Anda, berikan instruksi format, dan lakukan pembayaran. Anda akan menerima email konfirmasi beserta informasi pelacakan.`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-16 bg-surface">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Punya pertanyaan? Kami punya jawabannya. Berikut adalah pertanyaan paling umum 
            tentang layanan pemformatan dokumen kami.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs?.map((faq, index) => (
              <div
                key={faq?.id}
                className="bg-white rounded-xl shadow-soft overflow-hidden transition-all duration-300 hover:shadow-floating"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-muted/30 transition-colors duration-150"
                >
                  <h3 className="text-lg font-semibold text-foreground pr-4">
                    {faq?.question}
                  </h3>
                  <div className={`transform transition-transform duration-300 ${
                    openFAQ === index ? 'rotate-180' : ''
                  }`}>
                    <Icon name="ChevronDown" size={20} color="var(--color-muted-foreground)" />
                  </div>
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-5">
                    <div className="border-t pt-4">
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {faq?.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Masih Punya Pertanyaan */}
          <div className="mt-12 bg-primary/5 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Icon name="MessageCircle" size={32} color="var(--color-primary)" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Masih Punya Pertanyaan?
            </h3>
            <p className="text-muted-foreground mb-6">
              Tidak menemukan jawaban yang Anda cari? Tim dukungan kami siap membantu.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href="mailto:rapihdoc@gmail.com"
                className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-150"
              >
                <Icon name="Mail" size={18} />
                <span>rapihdoc@gmail.com</span>
              </a>
              <div className="hidden sm:block w-px h-6 bg-border"></div>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-success hover:text-success/80 transition-colors duration-150"
              >
                <Icon name="MessageCircle" size={18} />
                <span>Dukungan WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
