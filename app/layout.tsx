import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import FloatingContact from "@/components/FloatingContact";
import { ModalProvider } from "@/context/ModalContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rerabypooja.com"),
  title: {
    default: "RERA Consultants by Pooja Gowda | Leading Experts in Bangalore",
    template: "%s | RERA Consultants by Pooja Gowda"
  },
  description: "Premier Real Estate Consulting Services in Bangalore. Expert RERA registration, project compliance, and legal guidance for developers and agents in Karnataka.",
  keywords: [
    "RERA Bangalore",
    "RERA Registration Karnataka",
    "Real Estate Consultant Bangalore",
    "RERA Project Registration Bangalore",
    "Pooja Gowda",
    "RERA Compliance Audit",
    "RERA Agent Registration Bangalore",
    "RERA Legal Services"
  ],
  authors: [{ name: "Pooja Gowda" }],
  creator: "Pooja Gowda & Associates",
  publisher: "RERA Consultants",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  icons: {
    icon: "/rera-logo.png",
    apple: "/rera-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rerabypooja.com",
    siteName: "RERA Consultants by Pooja Gowda",
    title: "RERA Consultants by Pooja Gowda | Bangalore's Leading RERA Experts",
    description: "Expert RERA registration and compliance services for developers and agents in Bangalore and Karnataka.",
    images: [
      {
        url: "/rera-logo.png",
        width: 1200,
        height: 630,
        alt: "RERA Consultants by Pooja Gowda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RERA Consultants by Pooja Gowda",
    description: "Leading RERA experts in Bangalore and Karnataka.",
    images: ["/rera-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased bg-white text-emerald-950 font-sans`}
      >
        <ModalProvider>
          <Header />
          {children}
          <FloatingContact />
        </ModalProvider>
        {/* Datsnip analytics tracker. Site ID: sf_1e65bfd1cf1d88bd */}
        <Script id="datsnip-tracker" strategy="afterInteractive">
          {`(function(w,d,k){
  w._sf={siteId:k,ingestUrl:'https://api.datsnip.com'};
  var s=d.createElement('script');
  s.async=1;
  s.src='https://api.datsnip.com/sdk/tracker.js';
  d.head.appendChild(s);
})(window,document,'sf_1e65bfd1cf1d88bd');`}
        </Script>
      </body>
    </html>
  );
}
