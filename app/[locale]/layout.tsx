import type { Metadata } from "next";
import { siteOrigin } from "@/lib/site";
import { Inter } from "next/font/google";
import { ThemeProvider, ModeProvider } from "@/contexts";
import Footer from "@/components/Footer";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], display: "optional" });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params;
  
  const title = locale === 'es' 
    ? 'Erik Manuel Calderón Juárez - Frontend Developer'
    : 'Erik Manuel Calderón Juárez - Frontend Developer';
    
  const description = locale === 'es'
    ? 'Portfolio profesional de Erik Manuel Calderón Juárez, desarrollador frontend especializado en React/Next.js con experiencia en banca empresarial (BBVA).'
    : 'Professional portfolio of Erik Manuel Calderón Juárez, frontend developer specialized in React/Next.js with enterprise banking experience (BBVA).';

  return {
    metadataBase: new URL(siteOrigin),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', 'BBVA', 'Portfolio'],
    authors: [{ name: 'Erik Manuel Calderón Juárez' }],
    creator: 'Erik Manuel Calderón Juárez',
    openGraph: {
      type: 'website',
      locale: locale,
      url: siteOrigin,
      title,
      description,
      siteName: 'Erik Manuel Calderón Juárez Portfolio',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-icon.png" type="image/png" />
      </head>
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        <ThemeProvider>
          <ModeProvider>
            {children}
            <Footer locale={locale} />
          </ModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}