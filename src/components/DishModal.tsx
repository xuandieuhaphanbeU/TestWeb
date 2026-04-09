import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Dish } from "@/data/dishes";

interface DishModalProps {
  dish: Dish | null;
  onClose: () => void;
}

const DishModal = ({ dish, onClose }: DishModalProps) => (
  <AnimatePresence>
    {dish && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-background rounded-xl shadow-2xl max-w-lg w-full p-6 relative border border-border"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>

          <h3 className="font-display text-2xl font-bold text-primary mb-2">
            {dish.name}
          </h3>

          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${
            dish.season === "dry"
              ? "bg-dry/20 text-dry"
              : "bg-flood/20 text-flood"
          }`}>
            {dish.season === "dry" ? "🌾 Mùa Khô" : "🌊 Mùa Nước Nổi"}
          </span>

          <p className="text-foreground/80 leading-relaxed mb-4">{dish.description}</p>

          <div className="mb-4">
            <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
              Nguồn gốc
            </h4>
            <p className="text-foreground/70 text-sm leading-relaxed">{dish.origin}</p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
              Nguyên liệu
            </h4>
            <div className="flex flex-wrap gap-2">
              {dish.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default DishModal;
