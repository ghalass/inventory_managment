import "./globals.css";
import Providers from "@/app/providers";
import { Cairo, Ubuntu } from "next/font/google";

const cairo = Cairo({
  subsets: ["latin"],
  weight: ["400", "500", "700", "200"],
  variable: "--font-cairo",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

export const metadata = {
  title: "Mon App",
  description: "Exemple Next.js avec Auth JWT + Prisma",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={cairo.className}>
      <body className="bg-gray-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
