import type { Metadata } from 'next'
import { Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import { ThemeProvider } from 'next-themes'
import NextTopLoader from 'nextjs-toploader';
import SessionProviderComp from '@/components/nextauth/SessionProvider'
import { LanguageProvider } from '@/contexts/LanguageContext'

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reactive Physio Clinic - Fizioterapi & Rehabilitim në Prishtinë",
  description:
    "Reactive Physio Clinic ofron shërbime moderne fizioterapie, rehabilitim sportiv dhe trajtime personalizuese në Prishtinë. Specializëm në trajtimin e dhimbshërive muskuloskeletale.",
  keywords: [
    "fizioterapi",
    "fizioterapeut Prishtinë",
    "rehabilitim sportiv",
    "fizioterapi në Kosovë",
    "Reactive Physio Clinic",
    "terapi manuale",
    "dhimbje shpine",
    "rehabilitim pas operacionit",
    "fizioterapi sportive",
    "osteopati",
  ],
  openGraph: {
    title: "Reactive Physio Clinic - Qendra e Fizioterapisë në Prishtinë",
    description:
      "Klinikë moderne fizioterapie me qasje shkencore. Ofrojmë terapi manuale, rehabilitim sportiv, trajtime posturale dhe programe personalizuese për shëndetin tuaj muskuloskeletal.",
    url: "https://www.reactivephysio.com",
    siteName: "Reactive Physio Clinic",
    images: [
      {
        url: "https://www.reactivephysio.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Reactive Physio Clinic - Fizioterapi & Rehabilitim",
      },
    ],
    locale: "sq_AL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reactive Physio Clinic - Fizioterapi në Prishtinë",
    description: "Klinikë moderne fizioterapie me qasje shkencore dhe rezultate të verifikuara",
    images: ["https://www.reactivephysio.com/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://www.reactivephysio.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "GOOGLE_VERIFICATION_CODE_HERE",
    yandex: "YANDEX_VERIFICATION_CODE_HERE",
  },
};

export default function RootLayout({
  children,
  session,
}: Readonly<{
  children: React.ReactNode
  session: any
}>) {
  return (
    <html lang='sq'>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "name": "Reactive Physio Clinic",
              "description": "Klinikë moderne fizioterapie dhe rehabilitimi në Prishtinë, specializuar në trajtime muskuloskeletale dhe rehabilitim sportiv.",
              "image": "https://www.reactivephysio.com/logo.png",
              "@id": "https://www.reactivephysio.com",
              "url": "https://www.reactivephysio.com",
              "telephone": "+38349123456",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rruga e Dëshmorëve",
                "addressLocality": "Prishtinë",
                "postalCode": "10000",
                "addressCountry": "XK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 42.6629,
                "longitude": 21.1655
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                  ],
                  "opens": "08:00",
                  "closes": "20:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "09:00",
                  "closes": "15:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/ReactivePhysioClinic",
                "https://www.instagram.com/reactivephysioclinic"
              ],
              "priceRange": "$$",
              "medicalSpecialty": [
                "Physiotherapy",
                "Sports medicine",
                "Rehabilitation"
              ],
              "service": [
                {
                  "@type": "MedicalProcedure",
                  "name": "Terapi Manuale"
                },
                {
                  "@type": "MedicalProcedure",
                  "name": "Rehabilitim Sportiv"
                },
                {
                  "@type": "MedicalProcedure",
                  "name": "Trajtim Postural"
                }
              ]
            }),
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <LanguageProvider>
        <body className={`${font.className} bg-white dark:bg-gray-900 antialiased`}>
          <NextTopLoader color="#3b82f6" height={3} showSpinner={false} />
          <SessionProviderComp session={session}>
            <ThemeProvider
              attribute='class'
              enableSystem={true}
              defaultTheme='light'
              disableTransitionOnChange
            >
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
            </ThemeProvider>
          </SessionProviderComp>
        </body>
      </LanguageProvider>
    </html>
  )
}
