import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Бус, є бус - Транспортний кооператив преміум-класу",
  description: "Сучасні пасажирські та корпоративні перевезення по Україні та Європі з високим рівнем безпеки, комфорту та сервісу.",
  metadataBase: new URL("https://bus-ebus.ua"),
  openGraph: {
    title: "Бус, є бус - Преміальні пасажирські перевезення",
    description: "Надійні подорожі Україною та Європою. Комфортабельний автопарк з Wi-Fi, кондиціонерами та індивідуальними розетками.",
    type: "website",
    locale: "uk_UA",
    siteName: "Бус, є бус",
  },
  twitter: {
    card: "summary_large_image",
    title: "Бус, є бус - Транспортна компанія",
    description: "Комфортні та безпечні пасажирські рейси по Україні та за кордон.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={`${montserrat.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg-primary text-white">
        {children}
      </body>
    </html>
  );
}
