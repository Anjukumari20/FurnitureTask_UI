import Link from "next/link";

export default function EmptyState({ title, subtitle, ctaLabel, ctaHref }) {
  return (
    <div className="text-center" style={{ padding: "70px 20px" }}>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      {subtitle && <p className="text-muted mb-3">{subtitle}</p>}
      {ctaLabel && ctaHref && (
        <Link href={ctaHref} className="btn btn-primary">
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
