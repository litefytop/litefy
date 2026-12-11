export default function Demo() {
  return (
    <button
      type="button"
      className="card card-button bg-card text-card-foreground mx-auto max-w-96 p-6"
    >
      <p className="font-strong">Clickable card</p>
      <p className="mt-1 text-sm leading-body">The whole card is a button — hover lifts, press flattens, focus ring built in.</p>
    </button>
  );
}
