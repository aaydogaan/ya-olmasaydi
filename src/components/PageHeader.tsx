export function PageHeader({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <header className="border-b border-line bg-paper py-12 text-center">
      {kicker ? <p className="mb-2 font-display text-sm font-semibold text-brand">{kicker}</p> : null}
      <h1 className="font-display text-3xl font-semibold md:text-4xl">{title}</h1>
    </header>
  );
}
