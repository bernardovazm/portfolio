export default function SectionHeading({
  id,
  title,
  subtitle,
}: {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
}) {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      <h2 id={id} className="text-3xl font-bold tracking-tight text-balance text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-pretty text-zinc-400">{subtitle}</p>}
    </header>
  );
}
