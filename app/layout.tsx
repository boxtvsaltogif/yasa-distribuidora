import type { Metadata, Viewport } from "next";
import "./globals.css";

const publicOrigin = "https://boxtvsaltogif.github.io";
const publicPath = "/yasa-distribuidora";
const publicUrl = `${publicOrigin}${publicPath}/`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071a33",
};

export const metadata: Metadata = {
    metadataBase: new URL(publicOrigin),
    title: "YASA Distribuidora | Perfumaria e Produtos Premium",
    description: "Representação e distribuição de perfumaria, cosméticos e produtos premium para o varejo de Salto, Itu, Indaiatuba e região.",
    alternates: { canonical: publicUrl },
    icons: { icon: `${publicPath}/favicon.svg` },
    robots: { index: true, follow: true },
    verification: { google: "0hj4a-aFu24exsOEN3pd9WWPPVUvsyD8Kf1Jyt7WvlQ" },
    openGraph: {
      title: "YASA Distribuidora",
      description: "Produtos selecionados. Parcerias que geram resultados.",
      type: "website",
      locale: "pt_BR",
      url: publicUrl,
      siteName: "YASA Distribuidora",
      images: [{ url: `${publicOrigin}${publicPath}/og.png`, width: 1792, height: 896, alt: "YASA Distribuidora" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "YASA Distribuidora",
      description: "Produtos selecionados. Parcerias que geram resultados.",
      images: [`${publicOrigin}${publicPath}/og.png`],
    },
  };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}<script async src="https://www.googletagmanager.com/gtag/js?id=G-1VMDRLMP8N" /><script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-1VMDRLMP8N');" }} /></body>
    </html>
  );
}
