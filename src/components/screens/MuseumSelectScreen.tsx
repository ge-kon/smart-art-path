import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Star } from "lucide-react";

interface MuseumSelectScreenProps {
  onSelect: (museum: string) => void;
  onBack: () => void;
}

const museums = [
  { id: "hermitage", name: "Эрмитаж", city: "Санкт-Петербург", time: "3-4 ч", rating: 4.9 },
  { id: "tretyakov", name: "Третьяковская галерея", city: "Москва", time: "2-3 ч", rating: 4.8 },
  { id: "pushkin", name: "ГМИИ им. Пушкина", city: "Москва", time: "2-3 ч", rating: 4.7 },
  { id: "russian", name: "Русский музей", city: "Санкт-Петербург", time: "2-3 ч", rating: 4.8 },
  { id: "garage", name: "Музей «Гараж»", city: "Москва", time: "1-2 ч", rating: 4.5 },
];

const MuseumSelectScreen = ({ onSelect, onBack }: MuseumSelectScreenProps) => {
  return (
    <div className="flex flex-col h-full px-6 pt-4 pb-6">
      <div className="flex items-center gap-3 mb-6">
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <h1 className="text-lg font-bold font-mono-display">Выберите музей</h1>
      </div>

      {/* Search */}
      <input
        placeholder="Поиск музея..."
        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary text-sm mb-4"
      />

      <div className="flex-1 space-y-3 overflow-y-auto">
        {museums.map((m, i) => (
          <motion.button
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(m.name)}
            className="w-full glass-surface rounded-xl p-4 text-left"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground">{m.name}</h3>
                <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{m.city}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-primary">
                <Star className="w-3 h-3 fill-primary" />
                <span className="text-xs font-mono-display">{m.rating}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span className="text-xs">{m.time}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default MuseumSelectScreen;
