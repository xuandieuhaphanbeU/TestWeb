import { useState } from "react";
import { motion } from "framer-motion";

const comparisons = [
  {
    title: "Cách chế biến",
    old: {
      label: "Xưa",
      description: "Nướng trui thô sơ bằng rơm — cá lóc nguyên con vùi trong rơm khô, đốt lửa giữa đồng. Không nồi niêu, không gia vị cầu kỳ.",
    },
    new: {
      label: "Nay",
      description: "Nướng lu hiện đại — cá được ướp gia vị, nướng trong lu đất nung với than hoa. Giữ nguyên hồn món ăn nhưng tinh tế hơn.",
    },
  },
  {
    title: "Trình bày",
    old: {
      label: "Xưa",
      description: "Chén sành, dĩa đất, lá chuối lót — mộc mạc, giản dị. Ăn bốc tay giữa đồng, quây quần bên bếp lửa.",
    },
    new: {
      label: "Nay",
      description: "Đĩa gốm nghệ thuật, food styling chuyên nghiệp. Trình bày đẹp mắt cho du khách, giữ được bản sắc nhưng nâng tầm thẩm mỹ.",
    },
  },
  {
    title: "Nguyên liệu",
    old: {
      label: "Xưa",
      description: "100% từ thiên nhiên — cá đồng, rau dại, gia vị tự trồng. Mùa nào thức nấy, không có chợ búa.",
    },
    new: {
      label: "Nay",
      description: "Kết hợp nguyên liệu truyền thống với gia vị hiện đại. Sử dụng thêm nước mắm công nghiệp, bột nêm, nhưng vẫn ưu tiên nguyên liệu địa phương.",
    },
  },
  {
    title: "Mục đích",
    old: {
      label: "Xưa",
      description: "Ăn để sinh tồn — bữa cơm no đủ sau ngày lao động nặng nhọc trên đồng ruộng.",
    },
    new: {
      label: "Nay",
      description: "Ăn là trải nghiệm văn hóa — du lịch ẩm thực, thưởng thức và tìm hiểu câu chuyện đằng sau mỗi món ăn.",
    },
  },
];

const ComparePage = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="container py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-3">So sánh</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Xưa <span className="text-primary italic">&</span> Nay
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sự phát triển nhưng vẫn giữ được "cốt" của Vĩnh Long
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {comparisons.map((c, i) => (
            <button
              key={c.title}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Split view */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-0 max-w-4xl mx-auto rounded-xl overflow-hidden border border-border shadow-lg"
        >
          <div className="bg-dry/10 p-8 md:p-10">
            <span className="inline-block bg-dry/20 text-dry text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              {comparisons[active].old.label}
            </span>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              {comparisons[active].title}
            </h3>
            <p className="text-foreground/70 leading-relaxed">
              {comparisons[active].old.description}
            </p>
          </div>
          <div className="bg-flood/10 p-8 md:p-10">
            <span className="inline-block bg-flood/20 text-flood text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              {comparisons[active].new.label}
            </span>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              {comparisons[active].title}
            </h3>
            <p className="text-foreground/70 leading-relaxed">
              {comparisons[active].new.description}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ComparePage;
