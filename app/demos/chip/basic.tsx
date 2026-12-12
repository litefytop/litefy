export default function Demo() {
  return (
    <div className="mx-auto flex flex-wrap items-center justify-center gap-2">
      <span className="chip bg-background text-foreground">Surface</span>
      <span className="chip bg-primary text-primary-foreground">Primary</span>
      <span className="chip bg-transparent text-foreground">Outline</span>
      <span className="chip bg-success text-success-foreground">Success</span>
      <span className="chip bg-warning text-warning-foreground">Warning</span>
      <span className="chip bg-destructive text-destructive-foreground">Destructive</span>
      <span className="chip bg-info text-info-foreground">Info</span>
    </div>
  );
}
