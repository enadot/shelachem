import Link from "next/link";
import type { ReactNode } from "react";

/*
  EmptyState — מצב ריק יפה שמוצג כשאין עדיין תוכן ב-CMS
  (או כש-Directus עוד לא רץ). אינו "נכשל" — מסביר למשתמש מה קורה.
*/
export default function EmptyState({
  icon = "✦",
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
      <div
        aria-hidden
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary-600"
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {action ? (
        <Link
          href={action.href}
          className="mt-6 inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
