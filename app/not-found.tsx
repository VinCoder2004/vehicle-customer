import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
export default function NotFound() {
  return <div className="container section not-found"><span className="empty-icon"><Search size={24}/></span><span className="eyebrow">NOT FOUND</span><h1>We couldn't find that vehicle.</h1><p className="muted">It may no longer be listed, or the link may be incorrect. Explore the current showroom to see what's available.</p><Link href="/vehicles" className="button button-primary"><ArrowLeft size={16}/> Back to showroom</Link></div>;
}
