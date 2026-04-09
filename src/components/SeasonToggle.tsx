import { Sun, Droplets } from "lucide-react";

interface SeasonToggleProps {
  season: "dry" | "flood";
  onToggle: () => void;
}

const SeasonToggle = ({ season, onToggle }: SeasonToggleProps) => (
  <button
    onClick={onToggle}
    className={`inline-flex items-center gap-3 px-6 py-3 rounded-full font-body font-medium text-sm transition-all duration-500 border-2 ${
      season === "dry"
        ? "bg-dry/15 border-dry text-dry hover:bg-dry/25"
        : "bg-flood/15 border-flood text-flood hover:bg-flood/25"
    }`}
  >
    {season === "dry" ? <Sun size={18} /> : <Droplets size={18} />}
    <span>Nút Giao Mùa</span>
    <span className="text-xs opacity-70">
      ({season === "dry" ? "Mùa Khô" : "Mùa Nước Nổi"})
    </span>
  </button>
);

export default SeasonToggle;
