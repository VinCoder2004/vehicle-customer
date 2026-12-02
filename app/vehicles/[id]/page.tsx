import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CalendarDays, Fuel, Gauge, MapPin, Palette, Phone, Settings2, ShieldCheck } from "lucide-react";
import VehicleCard from "@/components/VehicleCard";
import Reveal from "@/components/Reveal";
import { getCatalog } from "@/lib/catalog";
import { km, listedAgo, peso, store } from "@/lib/format";
import { vehicleImage } from "@/lib/images";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const unitId = (await params).id;
  const unit = (await getCatalog()).find((item) => item.unit_id === unitId) ?? null;
  return { title: unit ? `${unit.model_year ?? ""} ${unit.name}`.trim() : "Vehicle not found" };
}

export default async function VehicleDetail({ params }: Props) {
  const id = (await params).id;
  const catalog = await getCatalog();
  const unit = catalog.find((item) => item.unit_id === id);
  if (!unit) notFound();
  const reserved = unit.status === "Reserved";
  const related = catalog.filter((u) => u.unit_id !== unit.unit_id && u.category === unit.category && u.status === "In Stock").slice(0, 3);
  const specs = [
    { label: "Brand", value: unit.brand, icon: ShieldCheck },
    { label: "Vehicle type", value: unit.category, icon: Settings2 },
    { label: "Model year", value: unit.model_year ? String(unit.model_year) : "Not specified", icon: CalendarDays },
    { label: "Mileage", value: km(unit.mileage_km), icon: Gauge },
    { label: "Transmission", value: unit.transmission ?? "Not specified", icon: Settings2 },
    { label: "Fuel type", value: unit.fuel ?? "Not specified", icon: Fuel },
    { label: "Color", value: unit.color || "Not specified", icon: Palette },
  ];
  const phoneHref = store.phone.replace(/[^+\d]/g, "");

  return (
    <div className="detail-page container section">
      <Link href="/vehicles" className="back-link"><ArrowLeft size={16} /> Back to showroom</Link>
      <div className="detail-layout">
        <div className="detail-main">
          <Reveal><div className="detail-photo-wrap"><div className="detail-photo">
            <Image src={vehicleImage(unit.sku)} alt={`${unit.model_year ?? ""} ${unit.name}`} fill priority sizes="(max-width: 900px) 100vw, 62vw" />
          </div><span className={`status-pill detail-status ${reserved ? "status-reserved" : "status-available"}`}><i />{reserved ? "Reserved" : "Available to view"}</span></div></Reveal>
          <Reveal><section className="detail-spec-section"><div className="eyebrow">VEHICLE OVERVIEW</div><h2>Know the details.</h2><div className="spec-grid">{specs.map(({ label, value, icon: Icon }) => <div className="spec-item" key={label}><span className="spec-icon"><Icon size={17} /></span><span><small>{label}</small><strong>{value}</strong></span></div>)}</div></section></Reveal>
          <Reveal><div className="detail-note"><ShieldCheck size={20} /><div><strong>Take a closer look before you decide.</strong><p>Vehicle details shown here are based on the information currently available in our catalog. Contact the dealership to ask about condition, history, and viewing arrangements.</p></div></div></Reveal>
        </div>
        <aside className="detail-sidebar">
          <div className="detail-side-card">
            <div className="vehicle-card-kicker"><span>{unit.brand}</span><span>{unit.category}</span></div>
            <h1>{unit.model_year ? `${unit.model_year} ` : ""}{unit.name}</h1>
            <p className="detail-listed">{listedAgo(unit.added_at)}</p>
            <div className="detail-price">{peso(unit.price)}</div>
            <div className="detail-unit-code">Vehicle reference <strong>{unit.unit_id}</strong></div>
            <div className="detail-contact-divider" />
            <h3>{reserved ? "Currently reserved" : "Interested in this vehicle?"}</h3>
            <p className="muted">{reserved ? "Ask our team about this vehicle or other available options in the same category." : "Get in touch to ask questions or arrange a visit to see it in person."}</p>
            {store.phone ? <a className="button button-primary button-full" href={`tel:${phoneHref}`}><Phone size={17} /> Call {store.phone}</a> : <Link href="/contact" className="button button-primary button-full">Contact the dealership <ArrowUpRight size={17} /></Link>}
            <div className="detail-location"><MapPin size={16} /><span>{store.location}</span></div>
          </div>
          <div className="detail-help-card"><strong>Still comparing?</strong><p>Explore other pre-owned vehicles and find an option that works for you.</p><Link href="/vehicles" className="text-link">Browse all vehicles <ArrowUpRight size={15} /></Link></div>
        </aside>
      </div>
      {related.length > 0 && <section className="related-section"><Reveal><div className="section-heading-row"><div><span className="eyebrow">MORE TO EXPLORE</span><h2>Similar vehicles.</h2></div><Link href={`/vehicles?category=${encodeURIComponent(unit.category)}`} className="text-link">See all {unit.category} <ArrowUpRight size={16} /></Link></div></Reveal><div className="vehicle-grid">{related.map((u, i) => <Reveal key={u.unit_id} delay={i * .07}><VehicleCard unit={u} /></Reveal>)}</div></section>}
    </div>
  );
}
