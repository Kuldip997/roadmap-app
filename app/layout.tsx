import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevOps & MLOps Roadmap — Interactive Learning Path",
  description:
    "Master DevOps and MLOps with our interactive, visual roadmap. Track your progress through containerization, CI/CD, Kubernetes, ML pipelines, LLMOps, and more.",
  keywords: [
    "DevOps",
    "MLOps",
    "Roadmap",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "Machine Learning",
    "LLMOps",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
