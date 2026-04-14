import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Burger Bar JOJO Dubrovnik | Best Burgers Near Pile Gate",
  description:
    "Fresh burgers, jalapeño fries and sandwiches at the best prices in Dubrovnik. Just outside Pile Gate. Open daily 8am–10pm.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://burgerbarjojo.hr",
    siteName: "Burger Bar JOJO",
    title: "Burger Bar JOJO Dubrovnik | Best Burgers Near Pile Gate",
    description:
      "Fresh burgers, jalapeño fries and sandwiches at the best prices in Dubrovnik. Just outside Pile Gate. Open daily 8am–10pm.",
  },
  alternates: {
    canonical: "https://burgerbarjojo.hr",
    languages: {
      "en": "https://burgerbarjojo.hr",
      "hr": "https://burgerbarjojo.hr/hr",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="font-body bg-bg text-text-primary">{children}</body>
    </html>
  );
}
