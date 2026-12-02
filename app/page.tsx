import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Bike, CarFront, CircleDollarSign, Handshake, Zap } from "lucide-react";
import VehicleCard from "@/components/VehicleCard";
import HomeHero from "@/components/HomeHero";
import Reveal from "@/components/Reveal";
import { getCatalog } from "@/lib/catalog";
import { store } from "@/lib/format";
import { vehicleImage } from "@/lib/images";

export default async function Home() {
  const units = await getCatalog();
  const available = units.filter((u) => u.status === "In Stock");
  const featured = available.slice(0, 6);
  const counts = new Map<string, number>();
  for (const u of available) counts.set(u.category, (counts.get(u.category) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const heroUnit = featured[0] ?? units[0];

  return (
    <>
      <HomeHero count={available.length} image={heroUnit ? vehicleImage(heroUnit.sku) : "/placeholder.svg"} location={store.location} />

      <section className="trust-strip"><div className="container trust-strip-inner"><span><BadgeCheck size={17} /> Explore vehicle details</span><span><CircleDollarSign size={17} /> Compare within your budget</span><span><Handshake size={17} /> Speak with the dealership</span></div></section>

      <section className="container section section-spacious">
        <Reveal><div className="section-heading-row"><div><span className="eyebrow">FIND YOUR FIT</span><h2>What are you looking for?</h2><p className="section-subtitle">Start with the kind of ride that suits your everyday.</p></div><Link href="/vehicles" className="text-link">Explore all vehicles <ArrowUpRight size={16} /></Link></div></Reveal>
        <div className="category-grid">
          {categories.length > 0 ? categories.map(([name, count], i) => {
            const Icon = /motorcycle|motorbike/i.test(name) ? Bike : /electric|ev/i.test(name) ? Zap : CarFront;
            return <Reveal key={name} delay={i * .07}><Link href={`/vehicles?category=${encodeURIComponent(name)}`} className="category-tile"><span className="category-icon"><Icon size={23} /></span><span><strong>{name}</strong><small>{count} {count === 1 ? "vehicle" : "vehicles"} to explore</small></span><ArrowUpRight className="category-arrow" size={18} /></Link></Reveal>;
          }) : <div className="empty-state">Vehicle categories will appear when inventory is available.</div>}
        </div>
      </section>

      <section className="featured-section">
        <div className="container section section-spacious">
          <Reveal><div className="section-heading-row"><div><span className="eyebrow">THE CURRENT LINEUP</span><h2>Worth a closer look.</h2><p className="section-subtitle">A selection from our available pre-owned inventory.</p></div><Link href="/vehicles" className="button button-outline">View all inventory <ArrowRight size={16} /></Link></div></Reveal>
          {featured.length === 0 ? <div className="empty-state">Our inventory is being updated. Please check back soon.</div> : <div className="vehicle-grid">{featured.map((u, i) => <Reveal key={u.unit_id} delay={(i % 3) * .07}><VehicleCard unit={u} /></Reveal>)}</div>}
        </div>
      </section>

      <section className="container section section-spacious process-section">
        <Reveal><div className="section-heading-row"><div><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Your next vehicle, your way.</h2><p className="section-subtitle">Take your time, get the details, and decide when you're ready.</p></div></div></Reveal>
        <div className="process-grid">
          {[{n:"01",title:"Explore",desc:"Browse the available pre-owned vehicles and narrow down your options."},{n:"02",title:"Ask",desc:"Reach out to the dealership about a vehicle, its details, and viewing options."},{n:"03",title:"Visit",desc:"Arrange a visit to see the vehicle in person before making your decision."}].map((step, i) => <Reveal key={step.n} delay={i * .09}><div className="process-card"><span>{step.n}</span><h3>{step.title}</h3><p>{step.desc}</p></div></Reveal>)}
        </div>
      </section>

      <section className="container section-spacious"><Reveal><div className="closing-cta"><div><span className="eyebrow eyebrow-light">TAKE A LOOK AROUND</span><h2>A good next step can start with a closer look.</h2><p>Explore what's available and find a vehicle that feels right for you.</p></div><Link href="/vehicles" className="button button-light">Browse the showroom <ArrowUpRight size={17} /></Link></div></Reveal></section>
    </>
  );
}
