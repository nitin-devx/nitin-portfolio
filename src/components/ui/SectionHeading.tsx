interface SectionHeadingProps {
  title: string;
  label?: string;
}

export default function SectionHeading({
  title,
  label,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-4">
      <h2 className="text-lg font-medium">
        {title}
      </h2>

      {label && (
        <span className="font-mono text-xs text-muted">
          {label}
        </span>
      )}
    </div>
  );
}