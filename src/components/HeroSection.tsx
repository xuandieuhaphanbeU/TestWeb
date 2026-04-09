import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImg from "@/assets/hero-river.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Sông Tiền Vĩnh Long"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />

      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-primary-foreground/80 font-body text-sm tracking-[0.3em] uppercase mb-4"
        >
          Di sản Lục tỉnh Nam Kỳ
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground text-shadow-hero leading-tight"
        >
          Phù Sa
          <br />
          <span className="text-rice italic">Vị Giác</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 text-primary-foreground/80 font-body text-lg max-w-xl mx-auto"
        >
          Hương sắc Vĩnh Long — Hành trình ẩm thực qua ba thời kỳ
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          onClick={() => navigate("/tram-1")}
          className="mt-10 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-medium text-base hover:bg-primary/90 transition-colors animate-float"
        >
          <span>Xuống thuyền để bắt đầu</span>
          <ChevronDown size={20} />
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
