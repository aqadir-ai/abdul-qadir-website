import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Abdul Qadir — PhD | Computer Science, Machine Learning & Computer Vision",
  description:
    "Abdul Qadir, PhD in Computer Science and Mathematics Security (Sobresaliente Cum Laude, Universitat Rovira i Virgili). Marie Skłodowska-Curie Fellow at IRTA. Machine learning, computer vision, and quantitative modelling for aquaculture.",
  keywords: [
    "Abdul Qadir",
    "PhD",
    "Computer Vision",
    "Deep Learning",
    "AI",
    "Aquaculture",
    "URV",
    "Universitat Rovira i Virgili",
    "Marie Skłodowska-Curie",
    "IRTA",
  ],
  authors: [{ name: "Abdul Qadir" }],
  openGraph: {
    title: "Abdul Qadir — PhD | Computer Science, Machine Learning & Computer Vision",
    description:
      "PhD in Computer Science and Mathematics Security, Universitat Rovira i Virgili. Marie Skłodowska-Curie Fellow at IRTA.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
