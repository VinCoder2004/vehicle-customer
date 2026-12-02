import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Gauge, Fuel, Settings2 } from "lucide-react";
import type { Unit } from "@/lib/catalog";
import { km, peso } from "@/lib/format";
import { vehicleImage } from "@/lib/images";

export default function VehicleCard({ unit }: { unit: Unit }) {
  const reserved = unit.status === "Reserved";
  return (
    <Link href={`/vehicles/${encodeURIComponent(unit.unit_id)}`} className="vehicle-card">
      <div className="vehicle-card-image">
        <Image src={vehicleImage(unit.sku)} alt={`${unit.model_year ?? ""} ${unit.name}`} fill sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className={`status-pill ${reserved ? "status-reserved" : "status-available"}`}><i />{reserved ? "Reserved" : "Available"}</span>
        <span className="card-arrow"><ArrowUpRight size={18} /></span>
      </div>
      <div className="vehicle-card-content">
        <div className="vehicle-card-kicker"><span>{unit.brand}</span><span>{unit.category}</span></div>
        <h3>{unit.model_year ? `${unit.model_year} ` : ""}{unit.name}</h3>
        <div className="vehicle-meta">
          <span><Gauge size={14} />{km(unit.mileage_km)}</span>
          <span><Settings2 size={14} />{unit.transmission ?? "—"}</span>
          <span><Fuel size={14} />{unit.fuel ?? "—"}</span>
        </div>
        <div className="vehicle-card-bottom"><strong>{peso(unit.price)}</strong><span>View details <ArrowUpRight size={14} /></span></div>
      </div>
    </Link>
  );
}
