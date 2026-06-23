import Link from "next/link";
import Container from "@/components/Container";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import { getInstitutions, getPosts } from "@/lib/directus";

export const revalidate = 60;

function formatDate(value: string | null) {
  if (!value) return null;
  try {
    return new Intl.DateTimeFormat("he-IL", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [institutions, posts] = await Promise.all([
    getInstitutions(),
    getPosts(3),
  ]);

  const latestInstitutions = institutions.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-background">
        <Container className="py-20 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-secondary-100 px-3 py-1 text-sm font-semibold text-secondary-700">
              מימוש זכויות רפואיות — פשוט יותר
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
              הזכויות שלכם,{" "}
              <span className="text-primary-600">בלי הבירוקרטיה</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              שלכם מלווה אתכם בתהליך מול ביטוח לאומי, קופות החולים ומשרד
              הבריאות — מסבירים בשפה פשוטה אילו זכויות מגיעות לכם ואיך לממש
              אותן.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/info"
                className="inline-flex items-center rounded-lg bg-secondary-500 px-5 py-3 text-base font-bold text-foreground shadow-sm transition-colors hover:bg-secondary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-600"
              >
                גלו את המוסדות
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center rounded-lg border border-primary-200 bg-background px-5 py-3 text-base font-semibold text-primary-700 transition-colors hover:bg-primary-50"
              >
                למאמרים והסברים
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* איך זה עובד */}
      <Container className="py-16">
        <h2 className="text-2xl font-bold text-foreground">איך זה עובד?</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            {
              n: "1",
              t: "מבינים את הזכויות",
              d: "מרכזים במקום אחד מידע ברור על הזכויות מול כל מוסד.",
            },
            {
              n: "2",
              t: "יודעים איך לפעול",
              d: "מדריכים שלב-אחר-שלב להגשת בקשות, ערעורים וטפסים.",
            },
            {
              n: "3",
              t: "מממשים בפועל",
              d: "ליווי אישי עד למימוש מלא של הזכות המגיעה לכם.",
            },
          ].map((step) => (
            <div
              key={step.n}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-lg font-bold text-white">
                {step.n}
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {step.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.d}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* מוסדות אחרונים */}
      <Container className="py-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-foreground">מוסדות</h2>
          <Link
            href="/info"
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            לכל המוסדות ←
          </Link>
        </div>
        <div className="mt-6">
          {latestInstitutions.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latestInstitutions.map((inst) => (
                <Card
                  key={inst.id}
                  href={`/info/${inst.slug}`}
                  title={inst.name}
                  description={inst.summary}
                  eyebrow="מוסד"
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="🏛️"
              title="עדיין אין מוסדות להצגה"
              description="ברגע שתוסיפו מוסדות ב-Directus (סטטוס published) הם יופיעו כאן אוטומטית."
              action={{ href: "/info", label: "לעמוד המוסדות" }}
            />
          )}
        </div>
      </Container>

      {/* פוסטים אחרונים */}
      <Container className="py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-foreground">מהבלוג</h2>
          <Link
            href="/blog"
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            לכל הפוסטים ←
          </Link>
        </div>
        <div className="mt-6">
          {posts.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Card
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  title={post.title}
                  description={post.excerpt}
                  eyebrow="מאמר"
                  meta={formatDate(post.published_date)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="✍️"
              title="עדיין אין פוסטים"
              description="כתבו את הפוסט הראשון ב-Directus והוא יתפרסם כאן עם פרסום (published)."
              action={{ href: "/blog", label: "לעמוד הבלוג" }}
            />
          )}
        </div>
      </Container>
    </>
  );
}
