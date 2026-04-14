import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Burger Bar JOJO Dubrovnik | Najbolji Burgeri Kod Pile Gate",
  description:
    "Svježi burgeri, jalapeño pomfrit i sendviči po najboljim cijenama u Dubrovniku. Odmah izvan Vrata od Pila. Otvoreno svaki dan 8–22h.",
  openGraph: {
    type: "website",
    locale: "hr_HR",
    url: "https://burgerbarjojo.hr/hr",
    siteName: "Burger Bar JOJO",
    title: "Burger Bar JOJO Dubrovnik | Najbolji Burgeri Kod Pile Gate",
    description:
      "Svježi burgeri, jalapeño pomfrit i sendviči po najboljim cijenama u Dubrovniku. Odmah izvan Vrata od Pila. Otvoreno svaki dan 8–22h.",
  },
  alternates: {
    canonical: "https://burgerbarjojo.hr/hr",
    languages: {
      en: "https://burgerbarjojo.hr",
      hr: "https://burgerbarjojo.hr/hr",
    },
  },
};

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return <div lang="hr">{children}</div>;
}
