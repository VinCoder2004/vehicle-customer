import Link from "next/link";
import VehicleCard from "@/components/VehicleCard";
import { getCatalog } from "@/lib/catalog";
import { store } from "@/lib/format";

export default async function Home() {
  const units = await getCatalog();
  const available = units.filter((u) => u.status === "In Stock");
  const featured = available.slice(0, 6);

  const counts = new Map<string, number>();
  for (const u of available) counts.set(u.category, (counts.get(u.category) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Quality pre-owned vehicles in {store.location.split(",")[0]}</h1>
          <p>Browse our live inventory, then visit the showroom to see your next car in person.</p>
          <form action="/vehicles" className="search">
            <input name="q" placeholder="Search brand or model, e.g. Toyota Vios" aria-label="Search vehicles" />
            <button type="submit">Search</button>
          </form>
          <p className="hero-count">{available.length} vehicles available right now</p>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="container section">
          <h2>Shop by type</h2>
          <div className="chips">
            {categories.map(([name, n]) => (
              <Link key={name} href={`/vehicles?category=${encodeURIComponent(name)}`} className="chip">
                {name} <span>{n}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container section">
        <div className="section-head">
          <h2>Newly listed</h2>
          <Link href="/vehicles">View all vehicles →</Link>
        </div>
        {featured.length === 0 ? (
          <p className="empty">Our inventory is being updated. Please check back soon.</p>
        ) : (
          <div className="grid">
            {featured.map((u) => <VehicleCard key={u.unit_id} unit={u} />)}
          </div>
        )}
      </section>

      <section className="container section visit">
        <h2>Visit our showroom</h2>
        <p>{store.name} · {store.location}</p>
        {store.phone && <p>Call us: {store.phone}</p>}
        <p className="muted">Ask our team about viewing, financing and trade-ins.</p>
      </section>
    </>
  );
}
