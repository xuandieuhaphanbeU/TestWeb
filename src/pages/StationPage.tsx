import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeasonToggle from "@/components/SeasonToggle";
import DishModal from "@/components/DishModal";
import { dishes, type Dish } from "@/data/dishes";
import dryImg from "@/assets/season-dry.jpg";
import floodImg from "@/assets/season-flood.jpg";

interface StationPageProps {
  station: 1 | 2 | 3;
}

const stationInfo = {
  1: {
    title: "Thuở Khai Hoang",
    subtitle: "Cổ đại / Nguyên bản",
    description: "Cách ăn sinh tồn, dựa vào tự nhiên. Người khai hoang vùng đất mới sống hòa mình với thiên nhiên sông nước — bắt cá dưới đồng, hái rau quanh nhà, nướng bằng rơm lửa. Mỗi món ăn là một câu chuyện sinh tồn.",
    next: "/tram-2",
    nextLabel: "Tiếp → Trạm 2: Giao Thoa",
  },
  2: {
    title: "Thời Giao Thoa",
    subtitle: "Lục tỉnh Nam Kỳ",
    description: "Sự xuất hiện của gia vị ngoại lai, kỹ thuật chế biến tinh tế hơn. Văn hóa Việt-Hoa-Khơ-me giao thoa tạo nên bản sắc ẩm thực Lục tỉnh độc đáo — từ bánh xèo lễ hội đến bún nước lèo mang dấu ấn Khơ-me.",
    next: "/tram-3",
    nextLabel: "Tiếp → Trạm 3: Hiện Đại",
  },
  3: {
    title: "Thời Hiện Đại",
    subtitle: "Sáng tạo từ di sản",
    description: "Food styling hiện đại, đóng gói thương hiệu. Di sản ẩm thực được nâng tầm thành sản phẩm du lịch và thương hiệu quốc gia — từ cam sành, bưởi Năm Roi đến trải nghiệm ẩm thực cù lao.",
    next: "/so-sanh",
    nextLabel: "Tiếp → So Sánh Xưa và Nay",
  },
};

const StationPage = ({ station }: StationPageProps) => {
  const [season, setSeason] = useState<"dry" | "flood">("dry");
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const navigate = useNavigate();
  const info = stationInfo[station];
  const stationDishes = dishes.filter(
    (d) => d.station === station && d.season === season
  );

  return (
    <div className="min-h-screen pt-16">
      {/* Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <motion.img
          key={season}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          src={season === "dry" ? dryImg : floodImg}
          alt={season === "dry" ? "Mùa khô" : "Mùa nước nổi"}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          width={1920}
          height={800}
        />
        <div className={`absolute inset-0 transition-colors duration-700 ${
          season === "dry"
            ? "bg-gradient-to-b from-dry/30 to-foreground/50"
            : "bg-gradient-to-b from-flood/30 to-foreground/50"
        }`} />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-primary-foreground/70 text-sm tracking-[0.2em] uppercase font-body mb-2">
            Trạm {station}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground text-shadow-hero">
            {info.title}
          </h1>
          <p className="text-primary-foreground/80 font-body mt-2 italic">{info.subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className={`transition-colors duration-700 ${
        season === "dry" ? "bg-dry/5" : "bg-flood/5"
      }`}>
        <div className="container py-12">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-foreground/70 leading-relaxed">{info.description}</p>
            <div className="mt-8">
              <SeasonToggle
                season={season}
                onToggle={() => setSeason(season === "dry" ? "flood" : "dry")}
              />
            </div>
          </div>

          {/* Dishes */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {stationDishes.map((dish, i) => (
              <motion.button
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedDish(dish)}
                className={`text-left p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  season === "dry"
                    ? "border-dry/30 bg-background hover:border-dry"
                    : "border-flood/30 bg-background hover:border-flood"
                }`}
              >
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {dish.name}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {dish.description}
                </p>
                <span className={`inline-block mt-3 text-xs font-medium ${
                  season === "dry" ? "text-dry" : "text-flood"
                }`}>
                  Nhấn để xem chi tiết →
                </span>
              </motion.button>
            ))}
          </div>

          {/* Next station */}
          <div className="text-center mt-12">
            <button
              onClick={() => navigate(info.next)}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-body font-medium hover:bg-primary/90 transition-colors"
            >
              {info.nextLabel}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default StationPage;
