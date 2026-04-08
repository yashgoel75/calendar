import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interactive Wall Calendar",
  description: "A modern, highly polished React/Next.js interactive calendar component inspired by a physical wall calendar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary/30 dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-primary/50">
        {children}
      </body>
    </html>
  );
}
