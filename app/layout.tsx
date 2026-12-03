import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import Link from "next/link";
import "./globals.css";
import { store } from "@/lib/format";
import ThemeProvider from "@/components/ThemeProvider";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: { default: `${store.name} · Pre-owned vehicles`, template: `%s · ${store.name}` },
  description: `Browse pre-owned cars, motorcycles and more in ${store.location}. Contact the dealership for current availability and viewing details.`,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const signedIn = (await cookies()).getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider nonce={nonce}>
          <SiteHeader brand={store.name} signedIn={signedIn} />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-main">
              <div className="footer-brand-block">
                <Link href="/" className="brand-lockup footer-brand"><span className="brand-name">{store.name}<small>PRE-OWNED VEHICLES</small></span></Link>
                <p>Browse the available vehicles, compare the details, and contact the dealership when you are ready to know more.</p>
              </div>
              <div className="footer-links"><strong>Explore</strong><Link href="/vehicles">Browse vehicles</Link><Link href="/how-it-works">How it works</Link><Link href="/contact">Contact</Link></div>
              <div className="footer-contact"><strong>Visit or get in touch</strong><span>{store.location}</span>{store.phone ? <a href={`tel:${store.phone.replace(/[^+\d]/g, "")}`}>{store.phone}</a> : <span>Contact details available at the showroom</span>}</div>
            </div>
            <div className="container footer-bottom"><span>© {new Date().getFullYear()} {store.name}. All rights reserved.</span><span>PRE-OWNED VEHICLES · {store.location.toUpperCase()}</span></div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
