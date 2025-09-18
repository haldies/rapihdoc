import React from 'react';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    services: [
      { name: "Pemformatan Dokumen", href: "#services" },
      { name: "Makalah Akademik", href: "#examples" },
      { name: "Laporan Bisnis", href: "#examples" },
      { name: "Dokumen Legal", href: "#examples" }
    ],
    company: [
      { name: "Tentang Kami", href: "#about" },
      { name: "Harga", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
      { name: "Kontak", href: "#contact" }
    ],
    support: [
      { name: "Pusat Bantuan", href: "#faq" },
      { name: "Kebijakan Privasi", href: "#privacy" },
      { name: "Syarat & Ketentuan", href: "#terms" },
      { name: "Kebijakan Pengembalian", href: "#refund" }
    ]
  };

  const socialLinks = [
    { name: "Instagram", icon: "Instagram", href: "https://instagram.com" }
  ];

  const handleLinkClick = (href) => {
    if (href?.startsWith('#')) {
      const element = document.getElementById(href?.substring(1));
      if (element) {
        const offsetTop = element?.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    } else {
      window.open(href, '_blank', 'noopener noreferrer');
    }
  };

  return (
    <footer className="bg-foreground text-white">
      <div className="container-max section-padding">

        {/* Konten Utama Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Bagian Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold">RapihDoC Pro</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Layanan pemformatan dokumen profesional dengan harga terjangkau.
              Ubah dokumen berantakan Anda menjadi file rapi dan profesional
              hanya dalam 24 jam.
            </p>

            {/* Info Kontak */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} color="#9CA3AF" />
                <span className="text-gray-300">rapihdoc@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={16} color="#9CA3AF" />
                <span className="text-gray-300">+6285159925340</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} color="#9CA3AF" />
                <span className="text-gray-300">Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Tautan Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Layanan</h3>
            <ul className="space-y-3">
              {footerLinks?.services?.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link?.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-150 text-left"
                  >
                    {link?.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-3">
              {footerLinks?.company?.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link?.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-150 text-left"
                  >
                    {link?.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Bantuan</h3>
            <ul className="space-y-3">
              {footerLinks?.support?.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link?.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-150 text-left"
                  >
                    {link?.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Media Sosial & Trust Badges */}
        <div className="border-t border-gray-700 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
            {/* Media Sosial */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-300 text-sm">Ikuti kami:</span>
              <div className="flex items-center space-x-4">
                {socialLinks?.map((social, index) => (
                  <button
                    key={index}
                    onClick={() => handleLinkClick(social?.href)}
                    className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300 hover-scale"
                    aria-label={`Follow us on ${social?.name}`}
                  >
                    <Icon name={social?.icon} size={18} color="#9CA3AF" />
                  </button>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-gray-300">
                <Icon name="Shield" size={16} />
                <span className="text-sm">SSL Aman</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Icon name="Award" size={16} />
                <span className="text-sm">Garansi Uang Kembali</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Bawah */}
        <div className="border-t border-gray-700 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} DocFormat Pro. Semua hak dilindungi.
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <button
                onClick={() => handleLinkClick('#privacy')}
                className="text-gray-400 hover:text-white transition-colors duration-150"
              >
                Kebijakan Privasi
              </button>
              <button
                onClick={() => handleLinkClick('#terms')}
                className="text-gray-400 hover:text-white transition-colors duration-150"
              >
                Syarat & Ketentuan
              </button>
              <button
                onClick={() => handleLinkClick('#cookies')}
                className="text-gray-400 hover:text-white transition-colors duration-150"
              >
                Kebijakan Cookie
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
