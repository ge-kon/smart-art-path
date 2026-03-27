import { motion } from "framer-motion";
import { ArrowLeft, Navigation, Clock, Footprints } from "lucide-react";

interface RouteScreenProps {
  museum: string;
  onStart: () => void;
  onBack: () => void;
}

const stops = [
  { id: 1, name: "Вход / Вестибюль", duration: "5 мин", type: "start" },
  { id: 2, name: "Зал импрессионистов", duration: "15 мин", type: "art" },
  { id: 3, name: "Голландская живопись", duration: "12 мин", type: "art" },
  { id: 4, name: "Скульптурная галерея", duration: "10 мин", type: "art" },
  { id: 5, name: "Зал Рембрандта", duration: "15 мин", type: "highlight" },
  { id: 6, name: "Современное искусство", duration: "10 мин", type: "art" },
];

const RouteScreen = ({ museum, onStart, onBack }: RouteScreenProps) => {
  return (
    <div className="flex flex-col h-full px-6 pt-4 pb-6">
      <div className="flex items-center gap-3 mb-4">
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <div>
          <h1 className="text-lg font-bold font-mono-display">Маршрут</h1>
          <p className="text-xs text-muted-foreground">{museum}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1 glass-surface rounded-xl p-3 text-center">
          <Clock className="w-4 h-4 text-primary mx-auto mb-1" />
          <div className="text-sm font-bold font-mono-display">67 мин</div>
          <div className="text-[10px] text-muted-foreground">Время</div>
        </div>
        <div className="flex-1 glass-surface rounded-xl p-3 text-center">
          <Footprints className="w-4 h-4 text-primary mx-auto mb-1" />
          <div className="text-sm font-bold font-mono-display">6</div>
          <div className="text-[10px] text-muted-foreground">Остановок</div>
        </div>
        <div className="flex-1 glass-surface rounded-xl p-3 text-center">
          <Navigation className="w-4 h-4 text-primary mx-auto mb-1" />
          <div className="text-sm font-bold font-mono-display">1.2 км</div>
          <div className="text-[10px] text-muted-foreground">Путь</div>
        </div>
      </div>

      {/* Route timeline */}
      <div className="flex-1 overflow-y-auto">
        <div className="relative pl-6">
          {/* Line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-border" />
          <div className="space-y-4">
            {stops.map((stop, i) => (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className={`absolute -left-6 top-1.5 w-4 h-4 rounded-full border-2 ${
                  stop.type === "highlight"
                    ? "border-primary bg-primary/30"
                    : stop.type === "start"
                    ? "border-primary bg-primary"
                    : "border-border bg-secondary"
                }`} />
                <div className="glass-surface rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${stop.type === "highlight" ? "text-primary" : "text-foreground"}`}>
                      {stop.name}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono-display">{stop.duration}</span>
                  </div>
                  {stop.type === "highlight" && (
                    <span className="inline-block mt-1 text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                      ★ Рекомендуем
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={onStart}
        className="w-full mt-4 bg-primary text-primary-foreground font-semibold py-4 rounded-xl flex items-center justify-center gap-2 glow-primary"
      >
        <Navigation className="w-4 h-4" />
        Начать экскурсию
      </motion.button>
    </div>
  );
};

export default RouteScreen;
