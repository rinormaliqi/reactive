"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { FooterLinks } from "@/app/api/footerlinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    {
      icon: "mdi:map-marker",
      title: "Adresa jonë",
      detail: "Prishtinë, Kosovë",
      description: "Rr. Norbert e Joki"
    },
    {
      icon: "mdi:phone",
      title: "Telefoni",
      detail: "+383 44 123 123",
      description: "E Hënë - E Premte: 08:00-20:00"
    },
    {
      icon: "mdi:email",
      title: "Email",
      detail: "info@physio.com",
      description: "Përgjigjemi brenda 24 orësh"
    },
    {
      icon: "mdi:clock-outline",
      title: "Orari i Punës",
      detail: "E Hënë - E Premte",
      description: "08:00 - 20:00 | E Shtunë: 09:00 - 15:00"
    }
  ];

  const socialLinks = [
    { icon: "mdi:facebook", href: "#", label: "Facebook" },
    { icon: "mdi:instagram", href: "#", label: "Instagram" },
    { icon: "mdi:linkedin", href: "#", label: "LinkedIn" },
    { icon: "mdi:youtube", href: "#", label: "YouTube" }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-white to-blue-50/30 pt-20 pb-8 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-50 to-transparent"></div>
      <div className="absolute top-0 right-10 w-80 h-80 bg-blue-200/10 rounded-full blur-3xl"></div>
      
      <div className="container max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-2xl p-8 lg:p-12 mb-16 -mt-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="grid lg:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Gati për të Filluar Udhëtimin tuaj Drejt Shëndetit?
              </h2>
              <p className="text-blue-100 text-lg">
                Rezervoni një konsultim falas dhe merrni një plan trajtimi të personalizuar.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <a
                href="#contact"
                className="px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl text-center text-lg"
              >
                Rezervo Konsultim
              </a>
              <a
                href="tel:+38344468100"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 text-center text-lg"
              >
                Na Telefononi
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                  <Icon icon="mdi:heart-pulse" className="text-white text-2xl" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-gray-900">ReActive</span>
                  <span className="text-2xl font-bold text-blue-700">Clinic</span>
                </div>
              </div>
            </Link>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Qendra e specializuar për fizioterapi dhe rehabilitim në Prishtinë. 
              Ofrojmë kujdes të personalizuar për të rikthyer lëvizshmërinë 
              dhe përmirësuar cilësinë e jetës.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mb-8">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <Icon icon={social.icon} className="text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4 grid sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="mdi:link" className="text-blue-600" />
                Shpejtë
              </h3>
              <ul className="space-y-3">
                {FooterLinks.slice(0, 5).map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-gray-600 hover:text-blue-600 flex items-center gap-2 group transition-all duration-200"
                    >
                      <Icon icon="mdi:chevron-right" className="text-blue-400 opacity-0 group-hover:opacity-100 transition-all" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Icon icon="mdi:information" className="text-blue-600" />
                Informacione
              </h3>
              <ul className="space-y-3">
                {FooterLinks.slice(5, 10).map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-gray-600 hover:text-blue-600 flex items-center gap-2 group transition-all duration-200"
                    >
                      <Icon icon="mdi:chevron-right" className="text-blue-400 opacity-0 group-hover:opacity-100 transition-all" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Icon icon="mdi:contact-mail" className="text-blue-600" />
              Na Kontaktoni
            </h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-200">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
                    <Icon icon={item.icon} className="text-blue-700 text-lg" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <p className="text-blue-700 font-semibold">{item.detail}</p>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map & Additional Info */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Icon icon="mdi:map-marker-radius" className="text-blue-600" />
              Na Gjeni Këtu
            </h3>
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl overflow-hidden relative">
              {/* Placeholder for map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Icon icon="mdi:map" className="text-6xl text-blue-300 mb-4" />
                  <p className="text-blue-700 font-semibold">Prishtinë, Kosovë</p>
                  <p className="text-gray-600 text-sm">Rr. Dëshmorët e Kombit, Pallati nr. 123</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Icon icon="mdi:clock-check" className="text-blue-600" />
              Orari i Trajtimit
            </h3>
            <div className="space-y-4">
              {[
                { day: "E Hënë - E Premte", time: "08:00 - 20:00" },
                { day: "E Shtunë", time: "09:00 - 15:00" },
                { day: "E Dielë", time: "Vetëm me takim" }
              ].map((schedule, index) => (
                <div key={index} className="flex justify-between items-center pb-3 border-b border-blue-100 last:border-0">
                  <span className="text-gray-700 font-medium">{schedule.day}</span>
                  <span className="text-blue-700 font-semibold">{schedule.time}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-white rounded-xl border border-blue-200">
              <p className="text-gray-600 text-sm">
                <Icon icon="mdi:information" className="inline mr-2 text-blue-500" />
                Takimet urgjente mund të rezervohen edhe jashtë orarit të punës.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-600">
                © {currentYear} <span className="text-blue-700 font-semibold">ReActive Prishtinë</span>. 
                Të gjitha të drejtat e rezervuara.
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Ndërtuar nga <span className="text-blue-600">Rinor Maliqi</span>
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="#" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                Kushtet e Shërbimit
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                Politika e Privatësisë
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                Cookies
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                Disclaimer
              </Link>
            </div>
          </div>

          {/* Accreditation Badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Icon icon="mdi:shield-check" className="text-green-500" />
              <span>Licencuar nga Ministria e Shëndetësisë</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Icon icon="mdi:medical-bag" className="text-blue-500" />
              <span>Anëtar i Asociacionit të Fizioterapisë së Kosovës</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Icon icon="mdi:certificate" className="text-amber-500" />
              <span>ISO 9001:2015 Certified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 hover:scale-110"
        aria-label="Kthehu në fillim"
      >
        <Icon icon="mdi:chevron-up" className="text-2xl" />
      </button>
    </footer>
  );
};

export default Footer;
