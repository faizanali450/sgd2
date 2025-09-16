import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Next.js Website",
  description: "A stylish multipage website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="bg-white/70 backdrop-blur sticky top-0 shadow-md">
          <div className="max-w-5xl mx-auto flex justify-between items-between p-5">
            <h1 className="text-xl font-bold text-indigo-600">NextSite</h1>
            <nav className="space-x-6 font-semibold text-gray-700">
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-6">{children}</main>

        <footer className="text-center text-gray-500 text-sm mt-12 mb-4">
          © 2025 NextSite. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
