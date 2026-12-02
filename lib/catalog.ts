export type Unit = {
  unit_id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  kind: string;
  model_year: number | null;
  mileage_km: number | null;
  fuel: string | null;
  transmission: string | null;
  color: string;
  price: number;
  status: "In Stock" | "Reserved";
  added_at: string;
};

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_ANON_KEY ?? "";

export async function getCatalog(): Promise<Unit[]> {
  if (!URL_ || !KEY) return [];
  try {
    const res = await fetch(
      `${URL_}/rest/v1/vehicle_catalog?select=*&order=added_at.desc&limit=500`,
      {
        headers: {
          apikey: KEY,
          ...(KEY.startsWith("eyJ") ? { Authorization: `Bearer ${KEY}` } : {}),
        },
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) return [];
    const rows = await res.json();
    if (!Array.isArray(rows)) return [];
    return rows.map((r) => ({
      ...r,
      price: Number(r.price),
      model_year: r.model_year == null ? null : Number(r.model_year),
      mileage_km: r.mileage_km == null ? null : Number(r.mileage_km),
    }));
  } catch {
    return [];
  }
}

export async function getUnit(id: string): Promise<Unit | null> {
  return (await getCatalog()).find((u) => u.unit_id === id) ?? null;
}
