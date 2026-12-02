import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section">
      <h1>Vehicle not found</h1>
      <p className="muted">It may have been sold. Browse what is available now.</p>
      <p><Link href="/vehicles" className="link-btn">View all vehicles</Link></p>
    </div>
  );
}
