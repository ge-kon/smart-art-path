import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Pause, SkipForward, Download, Battery, Volume2 } from "lucide-react";

interface PlayerScreenProps {
  tiredMode: boolean;
  onTired: () => void;
  onFinish: () => void;
  onBack: () => void;
}

const PlayerScreen = ({ tiredMode, onTired, onFinish, onBack }: PlayerScreenProps) => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35);
  const [currentStop, setCurrentStop] = useState(0);

  const stops = [
    { name: "Зал импрессионистов", artist: "Клод Моне — Водяные лилии", duration: tiredMode ? "1:00" : "4:32" },
    { name: "Голландская живопись", artist: "Ян Вермеер — Девушка с жемчужной серёжкой", duration: tiredMode ? "1:00" : "3:45" },
    { name: "Зал Рембрандта", artist: "Рембрандт — Ночной дозор", duration: tiredMode ? "1:00" : "5:10" },
  ];

  const current = stops[currentStop];

  return (
    <div className="flex flex-col h-full px-6 pt-4 pb-6">
      <div className="flex items-center justify-between mb-6">
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <span className="text-xs font-mono-display text-muted-foreground">
          {currentStop + 1} / {stops.length}
        </span>
        <motion.button whileTap={{ scale: 0.9 }} className="text-muted-foreground">
          <Volume2 className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Artwork placeholder */}
      <div className="relative aspect-square rounded-2xl bg-secondary border border-border overflow-hidden mb-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-3 animate-pulse-glow">
            <div className="w-3 h-3 rounded-full bg-primary" />
          </div>
          <p className="text-xs text-muted-foreground font-mono-display">AI Voice</p>
        </div>
        {tiredMode && (
          <div className="absolute top-3 right-3 bg-accent/20 text-accent-foreground px-2 py-1 rounded-full text-[10px] font-mono-display border border-accent/30">
            ⚡ Краткий режим
          </div>
        )}
      </div>

      {/* Info */}
      <div className="text-center mb-4">
        <h2 className="text-base font-bold">{current.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">{current.artist}</p>
        <p className="text-xs text-primary font-mono-display mt-1">
          Источник: WikiArt RAG
        </p>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground font-mono-display">1:35</span>
          <span className="text-[10px] text-muted-foreground font-mono-display">{current.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8 mb-6">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setPlaying(!playing)}
          className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center glow-primary-strong"
        >
          {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => {
            if (currentStop < stops.length - 1) {
              setCurrentStop(currentStop + 1);
              setProgress(0);
            } else {
              onFinish();
            }
          }}
          className="w-12 h-12 rounded-full bg-secondary text-foreground flex items-center justify-center"
        >
          <SkipForward className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        {!tiredMode && (
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onTired}
            className="flex-1 bg-destructive/10 border border-destructive/30 text-destructive py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2"
          >
            <Battery className="w-4 h-4" />
            Я устал
          </motion.button>
        )}
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="flex-1 bg-secondary border border-border py-3 rounded-xl text-sm font-medium text-foreground flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Скачать
        </motion.button>
      </div>
    </div>
  );
};

export default PlayerScreen;
