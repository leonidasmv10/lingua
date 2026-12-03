import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  title: "Inglés con manzanas",
  description: "Lecciones cortas e interactivas de inglés, explicadas en español.",
  manifest: basePath + "/manifest.webmanifest",
  icons: {
    icon: basePath + "/apple.svg",
    apple: basePath + "/apple.svg"
  }
};

export const viewport = {
  themeColor: "#f5f3ed"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
