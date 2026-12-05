import Reveal from "@/components/Reveal";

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
    <Reveal className="mx-auto mb-10 max-w-2xl text-center">
      <h2 id={id} className="text-3xl font-bold text-balance text-zinc-50">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-pretty opacity-80">{subtitle}</p>}
    </Reveal>
  );
}
