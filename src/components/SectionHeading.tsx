type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  dark?: boolean;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${dark ? "text-panel-soft" : "text-brand"}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`card-title mt-3 ${dark ? "text-panel-text" : "text-ink-strong"}`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-4 text-base leading-7 ${
            dark ? "text-panel-muted" : "text-muted"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
