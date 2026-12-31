import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JARVIS | Inteligência Artificial",
  description: "Sua inteligência artificial pessoal."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
