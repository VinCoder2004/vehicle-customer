import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { store } from "@/lib/format";

export const metadata: Metadata = {
  title: { default: `${store.name} · Pre-owned vehicles`, template: `%s · ${store.name}` },
  description: `Browse pre-owned cars, SUVs and EVs at ${store.name}, ${store.location}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container bar">
            <Link href="/" className="logo">{store.name}</Link>
            <nav>
              <Link href="/">Home</Link>
              <Link href="/vehicles">Vehicles</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <strong>{store.name}</strong>
            <span>{store.location}</span>
            {store.phone && <span>Call us: {store.phone}</span>}
          </div>
        </footer>
      </body>
    </html>
  );
}
