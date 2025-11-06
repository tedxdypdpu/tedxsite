import type { Metadata } from 'next'

import './globals.css'
import { satoshi } from './font'
import './embla.css'
import LenisScroll from '@/components/common/LenisScroll'
import SmoothScroll from '@/components/common/SmoothScroll'

import { Analytics } from "@vercel/analytics/next"
export const metadata: Metadata = {
  title: "TEDxDYPDPU",
  description: "TEDxDYPDPU",
  icons: {
    icon: [
      { url: "/images/favicon/favicon.ico" },
      { url: "/images/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/images/favicon/apple-touch-icon.png" }],
    other: [
      {
        rel: "manifest",
        url: "/images/favicon/site.webmanifest",
      },
    ],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* SEO Meta Tags */}
        <meta name="description" content="TEDxDYPDPU - Experience inspiring TEDxDYPDPU talks and events in Pune. Get your ticket now!" />
        <meta name="keywords" content="TED, TEDx, TEDxDYP, TEDxDYPDPU, TEDX, DYPDPU, TEDx Event, Speakers, Tickets, Pune, Conference, Inspiration, Ideas Worth Spreading" />
        <meta name="author" content="TEDxDYPDPU" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Open Graph for social sharing */}
        <meta property="og:title" content="TEDxDYPDPU | TED | TEDx | TEDxDYP | TEDxDYPDPU" />
        <meta property="og:description" content="Join TEDxDYPDPU for inspiring TEDxDYPDPU talks. Secure your ticket today!" />
  <meta property="og:image" content="https://tedxdypdpu.com/images/favicon/favicon-32x32.png" />
        <meta property="og:url" content="https://engg.dypvp.edu.in/TEDx/TDEx.aspx" />
        <meta property="og:type" content="event" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="TEDX DYPDPU | TED | TEDx | TEDxDYP | TEDxDYPDPU" />
        <meta name="twitter:description" content="Join TEDxDYPDPU for inspiring TEDx talks. Get your ticket now!" />
  <meta name="twitter:image" content="https://tedxdypdpu.com/images/favicon/favicon-32x32.png" />

        {/* Structured Data for Google Rich Results */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: `{
          "@context": "https://schema.org",
          "@type": "Event",
          "name": "TEDxDYPDPU | TED | TEDx | TEDxDYP | TEDxDYPDPU",
          "startDate": "2025-09-11T08:00",
          "endDate": "2025-09-11T18:00",
          "eventStatus": "https://www.tedxdypdpu.com/",
          "eventAttendanceMode": "https://www.tedxdypdpu.com/",
          "location": {
            "@type": "Place",
            "name": "Dr.D. Y. Patil Institute of Technology",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Sant Tukaram Nagar, Pimpri",
              "addressLocality": "Pune",
              "postalCode": "411018",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            }
          },
          "image": [
            "https://tedxdypdpu.com/images/favicon/favicon-32x32.png"
          ],
          "description": "TEDxDYPDPU - Experience inspiring TEDxDYPDPU talks and events in Pune. Get your ticket now!",
          "offers": {
            "@type": "Offer",
            "url": "https://engg.dypvp.edu.in/TEDx/TDEx.aspx",
            "price": "499",
            "priceCurrency": "INR",
            "availability": "https://www.tedxdypdpu.com/",
            "validFrom": "2025-08-01T09:00"
          },
          "performer": {
            "@type": "Organization",
            "name": "TEDX DYPDPU"
          },
          "sameAs": [
            "https://www.instagram.com/tedxdypdpu/",
            "https://m.youtube.com/@tedxdypdpu2025",
            "https://chat.whatsapp.com/DKHKV3Y4uMO8cjxs4RQtPW?mode=ac_t"
          ],
          "keywords": ["TED", "TEDx", "TEDxDYP", "TEDxDYPDPU", "TEDX", "DYPDPU", "TEDx Event", "Speakers", "Tickets", "Pune", "Conference"]
        }` }} />
        
        {/* Script to force mobile view on phones */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var isMobile = /Mobi|Android/i.test(navigator.userAgent);
                if (isMobile) {
                  var meta = document.querySelector("meta[name=viewport]");
                  if (meta) {
                    meta.setAttribute("content", "width=480, user-scalable=no");
                  }
                }
              })();
            `,
          }}
        />
      </head>
      <body className={satoshi.variable}>
        {/* <LenisScroll /> */}
        {/* <SmoothScroll /> */}
        <Analytics />


          {children}
      </body>
    </html>
  )
}
