export const peso = (n: number) => `₱${Math.round(n).toLocaleString("en-PH")}`;
export const km = (n: number | null) => n == null ? "Not specified" : `${n.toLocaleString("en-PH")} km`;
export function listedAgo(date: string) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
  if (!Number.isFinite(days) || days <= 0) return "Listed today";
  if (days === 1) return "Listed yesterday";
  if (days < 60) return `Listed ${days} days ago`;
  return `Listed ${Math.floor(days / 30)} months ago`;
}
export const store = {
  name: process.env.NEXT_PUBLIC_STORE_NAME ?? "SZKC Vehicles",
  location: process.env.NEXT_PUBLIC_STORE_LOCATION ?? "Bacolod City, Negros Occidental",
  phone: process.env.NEXT_PUBLIC_STORE_PHONE ?? "",
};
