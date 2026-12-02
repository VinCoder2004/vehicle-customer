import Link from "next/link";
import type { Metadata } from "next";
import VehicleCard from "@/components/VehicleCard";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = { title: "Vehicles" };

type Search = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const uniq = (list: (string | null)[]) =>
  [...new Set(list.filter((x): x is string => !!x))].sort();

export default async function Vehicles({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().toLowerCase();
  const brand = one(sp.brand);
  const category = one(sp.category);
  const fuel = one(sp.fuel);
  const transmission = one(sp.transmission);
  const maxPrice = Number(one(sp.max)) || 0;
  const sort = one(sp.sort) || "newest";

  const all = await getCatalog();
  let list = all.filter(
    (u) =>
      (!q || `${u.brand} ${u.name} ${u.category}`.toLowerCase().includes(q)) &&
      (!brand || u.brand === brand) &&
      (!category || u.category === category) &&
      (!fuel || u.fuel === fuel) &&
      (!transmission || u.transmission === transmission) &&
      (!maxPrice || u.price <= maxPrice),
  );

  list = [...list].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "mileage") return (a.mileage_km ?? 0) - (b.mileage_km ?? 0);
    if (sort === "year") return (b.model_year ?? 0) - (a.model_year ?? 0);
    return new Date(b.added_at).getTime() - new Date(a.added_at).getTime();
  });

  const select = (name: string, label: string, value: string, options: string[]) => (
    <label>
      {label}
      <select name={name} defaultValue={value}>
        <option value="">All</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <div className="container section">
      <h1>Pre-owned vehicles</h1>
      <form className="filters" method="get">
        <label>
          Search
          <input name="q" defaultValue={one(sp.q)} placeholder="Brand or model" />
        </label>
        {select("brand", "Brand", brand, uniq(all.map((u) => u.brand)))}
        {select("category", "Type", category, uniq(all.map((u) => u.category)))}
        {select("fuel", "Fuel", fuel, uniq(all.map((u) => u.fuel)))}
        {select("transmission", "Transmission", transmission, uniq(all.map((u) => u.transmission)))}
        <label>
          Max price (₱)
          <input name="max" type="number" min="0" step="50000" defaultValue={maxPrice || ""} placeholder="Any" />
        </label>
        <label>
          Sort by
          <select name="sort" defaultValue={sort}>
            <option value="newest">Newest listed</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="year">Newest model year</option>
            <option value="mileage">Lowest mileage</option>
          </select>
        </label>
        <div className="filter-actions">
          <button type="submit">Apply</button>
          <Link href="/vehicles" className="link-btn">Reset</Link>
        </div>
      </form>

      <p className="muted">{list.length} {list.length === 1 ? "vehicle" : "vehicles"} found</p>
      {list.length === 0 ? (
        <p className="empty">No vehicles match your filters. Try resetting them.</p>
      ) : (
        <div className="grid">
          {list.map((u) => <VehicleCard key={u.unit_id} unit={u} />)}
        </div>
      )}
    </div>
  );
}
