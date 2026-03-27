import { motion } from "framer-motion";
import { RotateCcw, Share2, Palette, Clock, Eye, Sparkles } from "lucide-react";

interface ProfileScreenProps {
  onRestart: () => void;
}

const stats = [
  { icon: Clock, label: "Время", value: "47 мин" },
  { icon: Eye, label: "Экспонатов", value: "12" },
  { icon: Palette, label: "Стиль", value: "Импрессионизм" },
];

const traits = [
  { label: "Визуал", value: 85 },
  { label: "Историк", value: 60 },
  { label: "Эстет", value: 92 },
  { label: "Исследователь", value: 70 },
];

const ProfileScreen = ({ onRestart }: ProfileScreenProps) => {
  return (
    <div className="flex flex-col h-full px-6 pt-4 pb-6">
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-3 glow-primary-strong"
        >
          <Sparkles className="w-8 h-8 text-primary" />
        </motion.div>
        <h1 className="text-xl font-bold font-mono-display text-gradient-primary">
          Ваш музейный профиль
        </h1>
        <p className="text-xs text-muted-foreground mt-1">Третьяковская галерея</p>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex-1 glass-surface rounded-xl p-3 text-center"
          >
            <s.icon className="w-4 h-4 text-primary mx-auto mb-1" />
            <div className="text-sm font-bold font-mono-display">{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Traits */}
      <div className="glass-surface rounded-xl p-4 mb-5">
        <h3 className="text-xs font-mono-display text-muted-foreground uppercase tracking-wider mb-3">
          Ваши черты
        </h3>
        <div className="space-y-3">
          {traits.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <div className="flex justify-between mb-1">
                <span className="text-sm text-foreground">{t.label}</span>
                <span className="text-xs font-mono-display text-primary">{t.value}%</span>
              </div>
              <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${t.value}%` }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Insight */}
      <div className="glass-surface rounded-xl p-4 mb-5">
        <p className="text-sm text-foreground leading-relaxed">
          <span className="text-primary font-semibold">Вывод:</span> Вы — визуальный эстет с тягой к цвету и свету. 
          Вам подойдут выставки Моне, Ренуара и японского искусства.
        </p>
      </div>

      <div className="mt-auto flex gap-3">
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="flex-1 bg-secondary border border-border py-3 rounded-xl text-sm font-medium text-foreground flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          Поделиться
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onRestart}
          className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 glow-primary"
        >
          <RotateCcw className="w-4 h-4" />
          Заново
        </motion.button>
      </div>
    </div>
  );
};

export default ProfileScreen;
