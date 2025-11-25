import "./globals.css";
import localFont from "next/font/local";
import Providers from "./providers";

const Averta = localFont({
  src: [
    {
      path: "../assets/fonts/Averta-Regular.otf",
      style: "normal",
      weight: "400",
    },
    {
      path: "../assets/fonts/Averta-RegularItalic.otf",
      style: "italic",
      weight: "400",
    },
    {
      path: "../assets/fonts/Averta-Light.otf",
      style: "normal",
      weight: "300",
    },
    {
      path: "../assets/fonts/Averta-LightItalic.otf",
      style: "italic",
      weight: "300",
    },
    {
      path: "../assets/fonts/Averta-Thin.otf",
      style: "normal",
      weight: "100",
    },
    {
      path: "../assets/fonts/Averta-ThinItalic.otf",
      style: "italic",
      weight: "100",
    },
    {
      path: "../assets/fonts/Averta-Extrathin.otf",
      style: "normal",
      weight: "200",
    },
    {
      path: "../assets/fonts/Averta-ExtrathinItalic.otf",
      style: "italic",
      weight: "200",
    },
    {
      path: "../assets/fonts/Averta-Semibold.otf",
      style: "normal",
      weight: "600",
    },
    {
      path: "../assets/fonts/Averta-SemiboldItalic.otf",
      style: "italic",
      weight: "600",
    },
    {
      path: "../assets/fonts/Averta-Bold.otf",
      style: "normal",
      weight: "700",
    },
    {
      path: "../assets/fonts/Averta-BoldItalic.otf",
      style: "italic",
      weight: "700",
    },
    {
      path: "../assets/fonts/Averta-ExtraBold.otf",
      style: "normal",
      weight: "800",
    },
    {
      path: "../assets/fonts/Averta-ExtraBoldItalic.otf",
      style: "italic",
      weight: "800",
    },
    {
      path: "../assets/fonts/Averta-Black.otf",
      style: "normal",
      weight: "900",
    },
    {
      path: "../assets/fonts/Averta-BlackItalic.otf",
      style: "italic",
      weight: "900",
    },
  ],
  variable: "--averta",
});

export const metadata = {
  title: "Next.js Boilerplate",
  description: "Next.js + Tailwind + Redux + Auth boilerplate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${Averta.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
