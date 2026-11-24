export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid size-9 place-items-center rounded-xl bg-gradient-brand shadow-glow">
        <span className="font-display text-lg font-bold text-background">L</span>
      </div>
      <div className="leading-tight">
        <div className="font-display text-lg font-bold tracking-[0.18em] text-gradient">LEARNIX</div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Think for yourself</div>
      </div>
    </div>
  );
}
