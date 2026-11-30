interface ClockDisplayProps {
  timeDisplay: string;
  seconds: string;
  dateLabel: string;
}

export function ClockDisplay({ timeDisplay, seconds, dateLabel }: ClockDisplayProps) {
  return (
    <div className="px-4 pb-3 text-center">
      <div className="flex items-end justify-center gap-1.5 leading-none">
        <span className="ux-mono text-[48px] font-semibold tracking-tight text-foreground">
          {timeDisplay}
        </span>
        <span className="ux-mono text-xl text-muted-foreground mb-1.5 font-normal">{seconds}</span>
      </div>
      <p className="text-[11px] text-muted-foreground mt-1">{dateLabel}</p>
    </div>
  );
}
