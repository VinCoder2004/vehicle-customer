import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import VehicleCard from "@/components/VehicleCard";
import { getCatalog, getUnit } from "@/lib/catalog";
import { km, listedAgo, peso, store } from "@/lib/format";
import { vehicleImageInfo } from "@/lib/images";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const unit = await getUnit(decodeURIComponent((await params).id));
  return { title: unit ? `${unit.model_year ?? ""} ${unit.name}`.trim() : "Vehicle not found" };
}

export default async function VehicleDetail({ params }: Props) {
  const id = decodeURIComponent((await params).id);
  const unit = await getUnit(id);
  if (!unit) notFound();

  const reserved = unit.status === "Reserved";
  const photo = vehicleImageInfo(unit.sku);
  const related = (await getCatalog())
    .filter((u) => u.unit_id !== unit.unit_id && u.category === unit.category)
    .slice(0, 3);

  const specs: [string, string][] = [
    ["Brand", unit.brand],
    ["Type", unit.category],
    ["Model year", unit.model_year ? String(unit.model_year) : "—"],
    ["Mileage", km(unit.mileage_km)],
    ["Transmission", unit.transmission ?? "—"],
    ["Fuel", unit.fuel ?? "—"],
    ["Color", unit.color],
  ];

  return (
    <div className="container section">
      <p className="crumbs"><Link href="/vehicles">← All vehicles</Link></p>
      <div className="detail">
        <div className="detail-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={`${unit.model_year ?? ""} ${unit.name}`} />
          {photo.isReferencePhoto && <span className="photo-note">Model reference photo · not the actual stock unit</span>}
        </div>
        <div>
          <span className={`badge inline ${reserved ? "badge-reserved" : "badge-ok"}`}>
            {reserved ? "Reserved" : "Available"}
          </span>
          <h1>{unit.model_year ? `${unit.model_year} ` : ""}{unit.name}</h1>
          <p className="price big">{peso(unit.price)}</p>
          <p className="muted">{listedAgo(unit.added_at)}</p>

          <table className="specs">
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k}><th>{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>

          <div className="contact">
            <h2>{reserved ? "This vehicle is currently reserved" : "Interested in this vehicle?"}</h2>
            <p>
              {reserved
                ? "Ask our team about similar vehicles or whether it becomes available again."
                : "Visit our showroom to view it and take a test drive."}
            </p>
            <p><strong>{store.name}</strong><br />{store.location}</p>
            {store.phone && <p>Call us: <a href={`tel:${store.phone.replace(/\s+/g, "")}`}>{store.phone}</a></p>}
            <p className="small muted">Mention vehicle code {unit.unit_id} when you contact us.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2>Similar vehicles</h2>
          <div className="grid">
            {related.map((u) => <VehicleCard key={u.unit_id} unit={u} />)}
          </div>
        </section>
      )}
    </div>
  );
}
