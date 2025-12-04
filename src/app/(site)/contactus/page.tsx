'use client';

import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Replace with your actual SheetDB API endpoint
      const response = await fetch('https://sheetdb.io/api/v1/8d8rss6fnxey9', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...formData,
            status: 'new'
          }
        })
      });

      if (response.ok) {
        setSubmitStatus({
          success: true,
          message: 'Kërkesa juaj u dërgua me sukses! Do t\'ju kontaktojmë së shpejti.'
        });
        setFormData({ fullName: '', phone: '', email: '', message: '' });
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        success: false,
        message: 'Ndodhi një gabim gjatë dërgimit të kërkesës. Ju lutem provoni përsëri ose na kontaktoni direkt.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact" className="container max-w-8xl mx-auto px-5 2xl:px-0 pt-32 md:pt-44 pb-14 md:pb-28">
      
      {/* Hyrja */}
      <div className="mb-16">
        <div className="flex gap-2.5 items-center justify-center mb-3">
          <span>
            <Icon
              icon={"mdi:medical-bag"}
              width={20}
              height={20}
              className="text-blue-600"
            />
          </span>
          <p className="text-base font-semibold text-blue-700 dark:text-blue-300">
            Kontaktoni Klinikën Tonë
          </p>
        </div>
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-4xl sm:text-52 font-medium tracking-tighter text-black dark:text-white mb-3 leading-10 sm:leading-14">
            Keni nevojë për trajtime fizioterapeutike?
          </h3>
          <p className="text-xm font-normal tracking-tight text-black/60 dark:text-white/60 leading-6">
            Pavarësisht nëse keni nevojë për rehabilitim, trajtim për dhimbje kronike, rikuperim pas lëndimi ose konsulta fizioterapeutike,
            specialistët tanë janë këtu për tju ndihmuar.
          </p>
        </div>
      </div>

      {/* Seksioni i Formës */}
      <div className="border border-blue-200 dark:border-blue-800 rounded-2xl p-4 shadow-xl bg-gradient-to-br from-blue-50 via-blue-100 to-white dark:from-blue-900/20 dark:via-gray-900 dark:to-gray-950">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Fotoja */}
          <div className="relative w-full lg:w-[55%] aspect-[3/4] lg:aspect-auto lg:h-[700px]">
            <Image
              src="/images/physio/contact.jpg"
              alt="Bio Center Fizioterapi"
              fill
              className="rounded-2xl object-cover shadow-lg"
              unoptimized={true}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl p-6 lg:p-12 flex flex-col justify-between">
              <div>
                <h5 className="text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight text-white mb-4">
                  Ekipi ynë i Fizioterapisë
                </h5>
                <p className="text-base md:text-lg font-normal text-white/80 max-w-md">
                  Bisedoni direkt me një fizioterapeut ose rezervoni konsultimin tuaj fillestar.
                </p>
              </div>
              <div className="flex flex-col gap-6 text-white">
                <Link href={"tel:+38344468100"} className="w-fit">
                  <div className="flex items-center gap-4 group w-fit">
                    <Icon
                      icon={"ph:phone"}
                      width={32}
                      height={32}
                      className="flex-shrink-0"
                    />
                    <p className="text-lg font-normal group-hover:text-blue-400 transition-colors">
                      +383 44 000 000
                    </p>
                  </div>
                </Link>
                <Link href={"mailto:info@biocenter-ks.com"} className="w-fit">
                  <div className="flex items-center gap-4 group w-fit">
                    <Icon
                      icon={"ph:envelope-simple"}
                      width={32}
                      height={32}
                      className="flex-shrink-0"
                    />
                    <p className="text-lg font-normal group-hover:text-blue-400 transition-colors">
                      info@physio.com
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-4">
                  <Icon
                    icon={"ph:map-pin"}
                    width={32}
                    height={32}
                    className="flex-shrink-0"
                  />
                  <p className="text-lg font-normal">
                    Rruga e Klinikës, Prishtinë, Kosovë
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Forma */}
          <div className="w-full lg:w-[45%] flex items-center">
            <div className="w-full">
              <h4 className="text-2xl md:text-3xl font-medium mb-8 text-black dark:text-white">
                Rezervoni një Konsultë
              </h4>
              
              {/* Notification Messages */}
              {submitStatus && (
                <div className={`mb-6 p-4 rounded-lg ${submitStatus.success ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'}`}>
                  <div className="flex items-center">
                    <Icon 
                      icon={submitStatus.success ? "mdi:check-circle" : "mdi:alert-circle"} 
                      className="mr-2 text-lg" 
                    />
                    {submitStatus.message}
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Emri i Plotë*"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="px-6 py-4 border border-white dark:border-blue-800 rounded-full outline-blue-500 focus:outline w-full disabled:opacity-70"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Numri i Telefonit*"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="px-6 py-4 border border-white dark:border-blue-800 rounded-full outline-blue-500 focus:outline w-full disabled:opacity-70"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="px-6 py-4 border border-white dark:border-blue-800 rounded-full outline-blue-500 focus:outline disabled:opacity-70"
                  />
                  <textarea
                    rows={6}
                    name="message"
                    placeholder="Na tregoni për problemin tuaj, lëndimet, trajtimet e dëshiruara ose pyetjet për fizioterapi."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="px-6 py-4 border border-white dark:border-blue-800 rounded-2xl outline-blue-500 focus:outline min-h-[180px] disabled:opacity-70"
                  ></textarea>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold w-full mobile:w-fit transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Icon icon="eos-icons:loading" className="text-xl" />
                        Po dërgohet...
                      </>
                    ) : (
                      'Dërgo Kërkesën'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Harta Google */}
  
    </div>
  );
}
