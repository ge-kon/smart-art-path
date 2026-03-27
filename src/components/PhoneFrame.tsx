import { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

const PhoneFrame = ({ children }: PhoneFrameProps) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="relative w-[375px] h-[812px] rounded-[3rem] border-2 border-border bg-card overflow-hidden shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-background rounded-b-2xl z-50" />
        {/* Status bar */}
        <div className="h-12 flex items-end justify-between px-8 pb-1 text-[10px] text-muted-foreground font-mono-display z-40 relative">
          <span>9:41</span>
          <span>●●●</span>
        </div>
        {/* Content */}
        <div className="h-[calc(100%-48px-34px)] overflow-y-auto">
          {children}
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-muted-foreground/30" />
      </div>
    </div>
  );
};

export default PhoneFrame;
