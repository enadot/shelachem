import Link from "next/link";
import type { ReactNode } from "react";

export default function Card({
  href,
  title,
  description,
  eyebrow,
  meta,
  cta = "קראו עוד",
}: {
  href: string;
  title: string;
  description?: string | null;
  eyebrow?: ReactNode;
  meta?: ReactNode;
  cta?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-border bg-background p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
    >
      {eyebrow ? (
        <span className="mb-2 inline-flex w-fit items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
          {eyebrow}
        </span>
      ) : null}
      <h3 className="text-lg font-bold text-foreground group-hover:text-primary-700">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      <div className="mt-4 flex items-center justify-between pt-1">
        {meta ? (
          <span className="text-xs text-muted">{meta}</span>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
          {cta}
          <span aria-hidden className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
        </span>
      </div>
    </Link>
  );
}
