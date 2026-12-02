import Link from "next/link";
import VehicleCard from "@/components/VehicleCard";
import HomeHero from "@/components/HomeHero";
import Reveal from "@/components/Reveal";
import { getCatalog } from "@/lib/catalog";
import { store } from "@/lib/format";
import { vehicleImage } from "@/lib/images";

export default async function Home() {
  const units = await getCatalog();
  const available = units.filter((u) => u.status === "In Stock");
  const featured = available.slice(0, 4);
  const counts = new Map<string, number>();
  for (const u of available) counts.set(u.category, (counts.get(u.category) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const heroUnit = featured[0] ?? units[0];

  return (
    <>
      <HomeHero count={available.length} image={heroUnit ? vehicleImage(heroUnit.sku) : "/placeholder.svg"} location={store.location} />

      <section className="trust-strip"><div className="container trust-strip-inner"><span>Explore vehicle details</span><span>Compare within your budget</span><span>Speak with the dealership</span></div></section>

      <section className="container section section-spacious">
        <Reveal><div className="section-heading-row"><div><span className="eyebrow">START WITH A CATEGORY</span><h2>What are you looking for?</h2><p className="section-subtitle">Browse by the type of vehicle that suits your everyday.</p></div><Link href="/vehicles" className="text-link">Explore all vehicles</Link></div></Reveal>
        <div className="category-grid">
          {categories.length > 0 ? categories.map(([name, count], i) => (
            <Link key={name} href={`/vehicles?category=${encodeURIComponent(name)}`} className="category-tile">
              <span className="category-count">{String(i + 1).padStart(2, "0")}</span>
              <span className="category-copy"><strong>{name}</strong><small>{count} {count === 1 ? "vehicle" : "vehicles"} available</small></span>
              <span className="category-action">Browse</span>
            </Link>
          )) : <div className="empty-state">Vehicle categories will appear when inventory is available.</div>}
        </div>
      </section>

      <section className="featured-section">
        <div className="container section section-spacious">
          <Reveal><div className="section-heading-row"><div><span className="eyebrow">THE CURRENT LINEUP</span><h2>Worth a closer look.</h2><p className="section-subtitle">A selection from our available pre-owned inventory.</p></div><Link href="/vehicles" className="button button-outline">View all inventory</Link></div></Reveal>
          {featured.length === 0 ? <div className="empty-state">Our inventory is being updated. Please check back soon.</div> : <div className="vehicle-grid">{featured.map((u, i) => <Reveal key={u.unit_id} delay={(i % 3) * .07}><VehicleCard unit={u} /></Reveal>)}</div>}
        </div>
      </section>

      <section className="process-section">
        <div className="container process-layout">
          <div className="process-intro"><span className="eyebrow eyebrow-light">A STRAIGHTFORWARD PROCESS</span><h2>Your next vehicle, without the pressure.</h2><p>Take your time, get the details, and decide when you are ready. The dealership can help you with the next step.</p></div>
          <ol className="process-list">
            <li><span>01</span><div><h3>Explore the lineup</h3><p>Browse available vehicles and compare the details.</p></div></li>
            <li><span>02</span><div><h3>Ask your questions</h3><p>Contact the dealership about condition and availability.</p></div></li>
            <li><span>03</span><div><h3>Arrange a visit</h3><p>See the vehicle in person before making a decision.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="container section-spacious"><div className="closing-cta"><div><span className="eyebrow eyebrow-light">READY WHEN YOU ARE</span><h2>Take a closer look at what is available.</h2><p>Explore the current lineup or get in touch with the dealership.</p></div><Link href="/vehicles" className="button button-light">Browse the showroom</Link></div></section>
    </>
  );
}
