import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface OnboardingScreenProps {
  userData: { age: string; level: string; prompt: string };
  setUserData: (fn: (prev: any) => any) => void;
  onNext: () => void;
}

const levels = [
  { id: "beginner", label: "Новичок", desc: "Первый раз в музее" },
  { id: "intermediate", label: "Любитель", desc: "Бываю иногда" },
  { id: "expert", label: "Эксперт", desc: "Знаю искусство" },
];

const OnboardingScreen = ({ userData, setUserData, onNext }: OnboardingScreenProps) => {
  return (
    <div className="flex flex-col h-full px-6 pt-4 pb-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-mono-display text-gradient-primary">
          MUSEAI
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Персональный гид по музеям
        </p>
      </div>

      <div className="flex-1 space-y-5">
        {/* Age */}
        <div className="space-y-2">
          <label className="text-xs font-mono-display text-muted-foreground uppercase tracking-wider">
            Возраст
          </label>
          <input
            type="number"
            placeholder="25"
            value={userData.age}
            onChange={(e) => setUserData((p: any) => ({ ...p, age: e.target.value }))}
            className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary text-sm"
          />
        </div>

        {/* Level */}
        <div className="space-y-2">
          <label className="text-xs font-mono-display text-muted-foreground uppercase tracking-wider">
            Уровень
          </label>
          <div className="space-y-2">
            {levels.map((l) => (
              <motion.button
                key={l.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => setUserData((p: any) => ({ ...p, level: l.id }))}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all text-left ${
                  userData.level === l.id
                    ? "border-primary bg-primary/10 glow-primary"
                    : "border-border bg-secondary"
                }`}
              >
                <div>
                  <div className={`text-sm font-medium ${userData.level === l.id ? "text-primary" : "text-foreground"}`}>
                    {l.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{l.desc}</div>
                </div>
                {userData.level === l.id && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Prompt */}
        <div className="space-y-2">
          <label className="text-xs font-mono-display text-muted-foreground uppercase tracking-wider">
            О чём вам интересно?
          </label>
          <textarea
            placeholder="Люблю импрессионизм, интересуюсь историей..."
            value={userData.prompt}
            onChange={(e) => setUserData((p: any) => ({ ...p, prompt: e.target.value }))}
            rows={3}
            className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary text-sm resize-none"
          />
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="w-full mt-4 bg-primary text-primary-foreground font-semibold py-4 rounded-xl flex items-center justify-center gap-2 glow-primary"
      >
        Начать
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </div>
  );
};

export default OnboardingScreen;
