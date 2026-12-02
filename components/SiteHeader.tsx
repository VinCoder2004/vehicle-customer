"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import BrandMark from "@/components/BrandMark";

const links = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Browse vehicles" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader({ brand }: { brand: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-lockup" onClick={() => setOpen(false)} aria-label={`${brand} home`}>
          <BrandMark />
          <span className="brand-name">{brand}<small>PRE-OWNED VEHICLES</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href || (link.href === "/vehicles" && pathname.startsWith("/vehicles")) ? "nav-link active" : "nav-link"}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/vehicles" className="button button-primary header-cta">Find a vehicle <ArrowUpRight size={16} /></Link>
          <button className="mobile-menu-button" type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={pathname === link.href ? "mobile-nav-link active" : "mobile-nav-link"}>{link.label}<ArrowUpRight size={16} /></Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
