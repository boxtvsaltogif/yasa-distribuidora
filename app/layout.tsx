import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071a33",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "yasadistrib-zsnoedcu.manus.space";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "YASA Distribuidora | Perfumaria e Produtos Premium",
    description: "Representação e distribuição de perfumaria, cosméticos e produtos premium para o varejo de Salto, Itu, Indaiatuba e região.",
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title: "YASA Distribuidora",
      description: "Produtos selecionados. Parcerias que geram resultados.",
      type: "website",
      locale: "pt_BR",
      images: [{ url: `${origin}/og.png`, width: 1792, height: 896, alt: "YASA Distribuidora" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "YASA Distribuidora",
      description: "Produtos selecionados. Parcerias que geram resultados.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
