import { Link } from "react-router-dom";
import { Music2, Briefcase, Trophy, Image as Gallery, GraduationCap, Sparkles } from "lucide-react";
import { categoryGradient, categoryKey, type CategoryKey } from "@/lib/categoryStyle";

const ICONS: Record<CategoryKey, React.ComponentType<{ className?: string }>> = {
  entertainment: Music2,
  business: Briefcase,
  sport: Trophy,
  exhibitions: Gallery,
  seminars: GraduationCap,
  default: Sparkles,
};

export default function CategoryCard({
  name,
  description,
}: {
  name: string;
  description?: string;
}) {
  const k = categoryKey(name);
  const Icon = ICONS[k];
  return (
    <Link
      to={`/events?category=${encodeURIComponent(name)}`}
      className={`group relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl p-5 text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated ${categoryGradient[k]}`}
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15" />
      <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/10" />
      <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-white/20 backdrop-blur">
        <Icon className="h-5 w-5" />
      </div>
      <div className="relative">
        <p className="text-base font-semibold">{name}</p>
        <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
          {description || "Browse events"}
        </p>
      </div>
    </Link>
  );
}