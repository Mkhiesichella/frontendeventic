export type CategoryKey =
  | "entertainment"
  | "business"
  | "sport"
  | "exhibitions"
  | "seminars"
  | "default";

export function categoryKey(name?: string | null): CategoryKey {
  const n = (name || "").toLowerCase().trim();
  if (n.startsWith("entertain")) return "entertainment";
  if (n.startsWith("busin")) return "business";
  if (n.startsWith("sport")) return "sport";
  if (n.startsWith("exhib")) return "exhibitions";
  if (n.startsWith("semin")) return "seminars";
  return "default";
}

export const categoryGradient: Record<CategoryKey, string> = {
  entertainment: "gradient-entertainment",
  business: "gradient-business",
  sport: "gradient-sport",
  exhibitions: "gradient-exhibitions",
  seminars: "gradient-seminars",
  default: "gradient-default",
};

export const categoryBadgeClass: Record<CategoryKey, string> = {
  entertainment: "bg-fuchsia-100 text-fuchsia-700",
  business: "bg-sky-100 text-sky-700",
  sport: "bg-orange-100 text-orange-700",
  exhibitions: "bg-emerald-100 text-emerald-700",
  seminars: "bg-rose-100 text-rose-700",
  default: "bg-muted text-muted-foreground",
};