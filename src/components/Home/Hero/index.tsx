"use client";
import { Icon } from '@iconify/react/dist/iconify.js'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState, useEffect } from "react";

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className='!py-0 relative'>
      <div className='bg-gradient-to-br from-blue-50 via-indigo-50/30 to-white overflow-hidden relative'>
        {/* Decorative background elements */}
        <div className="absolute top-10 left-5 w-72 h-72 bg-blue-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl"></div>
        
        <div className='container max-w-8xl mx-auto px-5 sm:px-10 lg:px-20 pt-16 md:pt-28 md:pb-80 relative'>
          
          {/* Main content grid - restructured for better balance */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text section */}
            <div className={`relative text-gray-800 z-10 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
                <Icon icon="mdi:star" className="text-amber-500" />
                <p className='text-blue-700 text-sm sm:text-base font-medium'>Kujdes i Personalizuar</p>
              </div>
              
              <h1 className="text-gray-900 text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight mb-6">
                <span className="bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                  Të rikthejme
                </span>
                <br className="hidden sm:block" />
                <span className="text-gray-800">lëvizjen së bashku</span>
                <br />
                <span className="text-blue-600 font-extrabold">Bio Center.</span>
              </h1>
              
              <p className="text-gray-600 text-lg mb-10 max-w-2xl">
                Terapi manuale dhe fizioterapi e specializuar për çdo nevojë. Përvoja dhe pasioni kombinohen për rezultate optimale.
              </p>

              <div className='flex flex-col xs:flex-row gap-4 mb-12'>
                <button
                  onClick={() => {
                    const section = document.getElementById('about');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="group py-4 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold text-base hover:from-blue-500 hover:to-indigo-500 duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                >
                  <span>Ekipa jonë</span>
                  <Icon icon="mdi:arrow-right" className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    const section = document.getElementById('contact');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="py-4 px-8 bg-white text-blue-600 rounded-2xl font-semibold text-base hover:bg-gray-50 duration-300 shadow-lg hover:shadow-xl border-2 border-blue-100"
                >
                  Na Kontakto
                </button>
              </div>
            </div>

            {/* Collage section - completely redesigned */}
            <div className={`relative lg:h-[500px] h-[400px] transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0 translate-x-10'}`}>
              {/* Collage container */}
              <div className="relative w-full h-full">
                
                {/* Main large image - with floating animation */}
                <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl z-20 animate-float`}>
                  <Image
                    src="/hero.png"
                    alt="Terapi kryesore"
                    fill
                    className="object-cover"
                    unoptimized
                    priority={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Top-right floating image */}
                <div className={`absolute top-4 right-4 md:top-8 md:right-8 w-32 h-40 md:w-40 md:h-48 rounded-2xl overflow-hidden shadow-xl z-10 rotate-6 hover:rotate-0 transition-all duration-500 hover:z-30 hover:scale-105 cursor-pointer group`}>
                  <Image
                    src="/hero2.png"
                    alt="Terapi 2"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
                  <div className="absolute top-2 left-2 w-6 h-1 bg-white/80 rotate-45"></div>
                </div>

                {/* Bottom-left floating image */}
                <div className={`absolute bottom-4 left-4 md:bottom-8 md:left-8 w-36 h-44 md:w-44 md:h-52 rounded-2xl overflow-hidden shadow-xl z-10 -rotate-6 hover:rotate-0 transition-all duration-500 hover:z-30 hover:scale-105 cursor-pointer group`}>
                  <Image
                    src="/hero3.png"
                    alt="Terapi 3"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-1 bg-white/80 -rotate-45"></div>
                </div>

                {/* Small decorative image */}
                <div className={`absolute top-1/3 left-6 md:left-12 w-24 h-32 md:w-28 md:h-36 rounded-xl overflow-hidden shadow-lg z-0 rotate-12 animate-pulse-slow`}>
                  <Image
                    src="/hero.png"
                    alt="Terapi 4"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent"></div>
                </div>

                {/* Floating elements decoration */}
                <div className="absolute top-10 left-10 w-6 h-6 rounded-full bg-blue-400/20 animate-bounce"></div>
                <div className="absolute bottom-20 right-20 w-4 h-4 rounded-full bg-indigo-400/30 animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="absolute top-32 right-32 w-3 h-3 rounded-full bg-amber-400/20 animate-bounce" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          </div>

          {/* Info Cards - redesigned */}
          <div className={`mt-16 md:mt-0 md:absolute md:bottom-8 lg:bottom-12 w-full md:w-auto left-0 md:left-1/2 md:-translate-x-1/2 transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className='bg-white/90 backdrop-blur-md py-6 px-8 rounded-3xl shadow-2xl border border-white/50'>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-gray-800'>
                
                <div className='flex flex-col items-center gap-3 group cursor-pointer'>
                  <div className='p-3 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl group-hover:from-blue-200 transition-all duration-300'>
                    <Icon icon="mdi:human-male" width={28} className="text-blue-700" />
                  </div>
                  <p className='text-sm md:text-base font-semibold text-center'>20+ Vjet Përvojë</p>
                  <p className='text-xs text-gray-500 text-center'>Ekspertizë e provuar</p>
                </div>

                <div className='flex flex-col items-center gap-3 group cursor-pointer'>
                  <div className='p-3 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl group-hover:from-indigo-200 transition-all duration-300'>
                    <Icon icon="mdi:hand-heart" width={28} className="text-indigo-700" />
                  </div>
                  <p className='text-sm md:text-base font-semibold text-center'>Trajtime Personalizuara</p>
                  <p className='text-xs text-gray-500 text-center'>Plan individual</p>
                </div>

                <div className='flex flex-col items-center gap-3 group cursor-pointer'>
                  <div className='p-3 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl group-hover:from-amber-200 transition-all duration-300'>
                    <Icon icon="mdi:clock-outline" width={28} className="text-amber-700" />
                  </div>
                  <p className='text-sm md:text-base font-semibold text-center'>Orar Fleksibel</p>
                  <p className='text-xs text-gray-500 text-center'>Përshtatje me nevojat tuaja</p>
                </div>

                <div className='flex flex-col items-center gap-3 group cursor-pointer'>
                  <div className='p-3 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl group-hover:from-emerald-200 transition-all duration-300'>
                    <Icon icon="mdi:calendar-check" width={28} className="text-emerald-700" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm md:text-base font-semibold">E Hënë - E Premte</p>
                    <p className="text-blue-600 font-bold text-sm">12:00 - 20:00</p>
                    <p className="text-xs text-gray-500 mt-1">E Shtunë: 12:00 - 16:00</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Add custom animations in style tag */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-15px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

export default Hero
