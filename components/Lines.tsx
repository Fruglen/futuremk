import type { ElementType, ReactNode } from "react";

/** A display headline whose lines rise into place. Lines are set by hand so
    every headline stays at two lines or fewer by design. */
export default function Lines({
  as: Tag = "h2",
  lines,
  className = "h2",
  delay = 0,
  id,
}: {
  as?: ElementType;
  lines: ReactNode[];
  className?: string;
  delay?: number;
  id?: string;
}) {
  return (
    <Tag className={className} data-lines style={{ ["--d" as string]: `${delay}ms` }} id={id}>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
