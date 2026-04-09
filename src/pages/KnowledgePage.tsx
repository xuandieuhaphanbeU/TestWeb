import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Landmark, UtensilsCrossed, ChevronDown } from "lucide-react";

const sections = [
  {
    icon: Droplets,
    title: "Tính Chu Kỳ — Mùa Nào Thức Nấy",
    content: `Người Vĩnh Long sống theo nhịp của dòng sông Tiền. Mỗi năm, khi nước lũ tràn về từ tháng 8 đến tháng 11, cả vùng đồng bằng chìm trong biển nước — nhưng đó không phải thiên tai, mà là "mùa lộc".

Mùa nước nổi mang theo phù sa màu mỡ, cá tôm sinh sôi. Đó là lúc bông súng nở trắng đồng, cá linh theo nước tràn vào, rau đồng mọc xanh mướt. Người dân đánh bắt cá, làm mắm, hái rau — bữa cơm phong phú nhất trong năm.

Mùa khô từ tháng 12 đến tháng 5, đất nứt nẻ, đồng ruộng khô cằn. Đây là mùa gặt lúa, mùa chuột đồng béo mập, mùa nướng trui trên đồng. Triết lý "mùa nào thức nấy" không chỉ là cách ăn — đó là cách sống hài hòa với tự nhiên.`,
  },
  {
    icon: Landmark,
    title: "Ảnh Hưởng Tôn Giáo — Ẩm Thực Chay Chùa Cổ",
    content: `Vĩnh Long là vùng đất của chùa chiền cổ kính. Ẩm thực chay tại đây không đơn thuần là kiêng thịt cá — đó là nghệ thuật biến rau củ thành những món ăn tinh tế, thanh tịnh.

Các chùa cổ Vĩnh Long nổi tiếng với bữa cơm chay giản dị nhưng đậm đà: canh khổ qua nhồi nấm, đậu hủ chiên sả ớt, gỏi cuốn rau đồng. Nguyên liệu hầu hết từ vườn chùa — rau muống, bầu bí, đậu đũa, nấm mèo.

Ảnh hưởng Phật giáo tạo nên một dòng chảy ẩm thực song song: bên cạnh những món mặn đậm đà, luôn có một thế giới chay thanh tịnh. Vào các ngày rằm, mùng một, hay mùa Vu Lan, cả vùng chuyển sang ăn chay — tạo nên nhịp ẩm thực độc đáo.`,
  },
  {
    icon: UtensilsCrossed,
    title: "Nguồn Gốc & Địa Danh — Món Ăn Gắn Liền Đất",
    content: `Mỗi món ăn Vĩnh Long đều gắn với một vùng đất, một câu chuyện:

• Chè thưng — gắn với các hội đình, lễ kỳ yên. Chè nấu từ đậu xanh, bột báng, nước cốt dừa, được dâng cúng trong các đình thần rồi chia cho bà con.

• Bánh tráng nem Lục Sĩ — làng nghề bánh tráng Lục Sĩ Thành có lịch sử hơn 100 năm. Bánh phơi nắng tự nhiên, mỏng trong, giòn rụm.

• Nem chua Vĩnh Long — vị chua thanh, cay nồng, gói trong lá chuối. Quà biếu không thể thiếu mỗi dịp Tết.

• Tàu hủ nóng Vĩnh Long — món ăn sáng bình dân, thơm mùi gừng và đường thốt nốt, bán ở khắp các con hẻm nhỏ.

Mỗi địa danh là một "vùng vị giác" — đi qua mỗi nơi, ta nếm được hương vị riêng biệt không lẫn vào đâu được.`,
  },
];

const KnowledgePage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="container py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-3">
            Kiến Thức
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Lớp Phù Sa <span className="text-primary italic">Sâu</span>
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Khám phá lịch sử, tôn giáo và văn hóa đằng sau mỗi hương vị
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {sections.map((section, i) => {
            const Icon = section.icon;
            const isOpen = openIndex === i;
            return (
              <div
                key={section.title}
                className="border border-border rounded-xl overflow-hidden bg-card"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-4 p-6 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-foreground flex-1">
                    {section.title}
                  </h2>
                  <ChevronDown
                    size={20}
                    className={`text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-foreground/70 leading-relaxed whitespace-pre-line text-sm">
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default KnowledgePage;
