export default function Demo() {
  return (
    <div className="card bg-card text-card-foreground texture-dots mx-auto flex max-w-96 flex-col gap-2 p-6">
      <p className="font-strong">Monthly revenue</p>
      <p className="font-mono text-2xl">US$11,197</p>
      <p className="text-sm leading-body typo-secondary">
        A dot matrix under the card face — the pattern follows the corner radius.
      </p>
    </div>
  );
}
