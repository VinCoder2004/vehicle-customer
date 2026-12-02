import Link from "next/link";
import type { Unit } from "@/lib/catalog";
import { km, listedAgo, peso } from "@/lib/format";
import { vehicleImageInfo } from "@/lib/images";

export default function VehicleCard({ unit }: { unit: Unit }) {
  const reserved = unit.status === "Reserved";
  const photo = vehicleImageInfo(unit.sku);
  return (
    <Link
      href={`/vehicles/${encodeURIComponent(unit.unit_id)}`}
      className="card"
    >
      <div className="card-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={`${unit.model_year ?? ""} ${unit.name}`}
          loading="lazy"
        />
        {photo.isReferencePhoto && (
          <span className="photo-note">Model reference photo</span>
        )}
        <span className={`badge ${reserved ? "badge-reserved" : "badge-ok"}`}>
          {reserved ? "Reserved" : "Available"}
        </span>
      </div>
      <div className="card-body">
        <h3>
          {unit.model_year ? `${unit.model_year} ` : ""}
          {unit.name}
        </h3>
        <p className="muted">
          {km(unit.mileage_km)} · {unit.transmission ?? "—"} ·{" "}
          {unit.fuel ?? "—"}
        </p>
        <p className="muted small">
          {unit.color} · {listedAgo(unit.added_at)}
        </p>
        <p className="price">{peso(unit.price)}</p>
      </div>
    </Link>
  );
}
