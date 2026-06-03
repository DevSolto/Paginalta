import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = "https://paginalta.com.br";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Paginalta — Copy estratégico + Dev front-end",
    template: "%s · Paginalta",
  },
  description:
    "Agência de conversão que entrega copy estratégico e desenvolvimento front-end no mesmo pacote. A gente clareia as suas vendas.",
  keywords: [
    "copywriting",
    "landing page",
    "página de vendas",
    "desenvolvimento front-end",
    "agência de conversão",
    "copy estratégico",
  ],
  authors: [{ name: "Paginalta" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Paginalta",
    title: "Paginalta — Copy estratégico + Dev front-end",
    description:
      "A gente une quem escreve e quem programa no mesmo pacote — e clareia a sua mensagem em uma página que transforma visita em venda.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paginalta — Copy estratégico + Dev front-end",
    description:
      "Copy estratégico e desenvolvimento front-end no mesmo pacote. A gente clareia as suas vendas.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Paginalta",
  description:
    "Agência de conversão que entrega copy estratégico e desenvolvimento front-end no mesmo pacote.",
  url: SITE_URL,
  email: "oi@paginalta.com.br",
  areaServed: "BR",
  priceRange: "R$ 1.500 – R$ 3.500",
  serviceType: ["Copywriting", "Desenvolvimento front-end", "Páginas de vendas"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
