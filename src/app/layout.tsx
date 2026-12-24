import type { Metadata } from "next";
import Link from "next/link";
import AuthNav from "@/components/AuthNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "KébangForum",
  description: "A discussion forum for the Mising community.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="bg-brand text-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
            <Link href="/" className="font-display text-2xl font-bold">KébangForum</Link>
            <AuthNav />
          </div>
        </header>
        <div className="weave" aria-hidden="true" />
        <main className="mx-auto max-w-5xl px-5 py-10">{children}</main>
        <footer className="px-5 py-8 text-center text-sm opacity-70">
          Made for the Mising community. Posts shown now are samples.
        </footer>
      </body>
    </html>
  );
}
