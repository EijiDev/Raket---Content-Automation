/** Shared bits for the six feature blocks. */
export function FeatureText({
  pain,
  title,
  children,
  className = "",
}: {
  pain: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`over-3d rise ${className}`}>
      <p className="text-lg text-ash-hi line-through decoration-coral decoration-2 sm:text-xl">{pain}</p>
      <h3 className="display mt-3 text-[clamp(1.95rem,7.6vw,3.9rem)]">{title}</h3>
      <div className="mt-5 max-w-[34rem] text-lg leading-relaxed text-cream/85">{children}</div>
    </div>
  );
}

export function Sample({ className = "" }: { className?: string }) {
  return <p className={`text-sm text-ash-hi ${className}`}>Halimbawa lang ito, hindi totoong account.</p>;
}
