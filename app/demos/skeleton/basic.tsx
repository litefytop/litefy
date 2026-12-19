export default function Demo() {
  return (
    <div className="flex w-64 justify-center">
      <div className="w-full">
        <div className="h-4 rounded-md bg-skeleton skeleton" />
        <div className="mt-2 h-4 w-2/3 rounded-md bg-skeleton skeleton" />
        <div className="mt-2 h-4 w-1/2 rounded-md bg-skeleton skeleton" />
      </div>
    </div>
  );
}
