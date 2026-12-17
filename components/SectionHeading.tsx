type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  as?: "h1" | "h2";
  lead?: string;
};

export default function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  lead,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="node-divider mb-4" aria-hidden="true" />
      {eyebrow && (
        <p className="mb-2 font-mono text-sm text-accent/80">{eyebrow}</p>
      )}
      <Heading className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </Heading>
      {lead && <p className="mt-3 max-w-2xl text-muted">{lead}</p>}
    </div>
  );
}
