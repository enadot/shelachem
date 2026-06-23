import type { Metadata } from "next";
import Container from "@/components/Container";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import { getInstitutions } from "@/lib/directus";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "מוסדות",
  description:
    "כל המוסדות שאנחנו מלווים מולם — ביטוח לאומי, קופות החולים, משרד הבריאות ועוד.",
};

export default async function InfoPage() {
  const institutions = await getInstitutions();

  return (
    <Container className="py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          מוסדות
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          ריכזנו עבורכם מידע על המוסדות המרכזיים שמולם מממשים זכויות רפואיות.
          בחרו מוסד כדי לקרוא על הזכויות והתהליך.
        </p>
      </header>

      <div className="mt-10">
        {institutions.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {institutions.map((inst) => (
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
            title="עדיין אין מוסדות"
            description="הוסיפו מוסדות בקולקציית institutions ב-Directus עם סטטוס published, והם יופיעו כאן מיד."
          />
        )}
      </div>

      {/* עוגן לצור קשר */}
      <section
        id="contact"
        className="mt-16 scroll-mt-24 rounded-2xl border border-border bg-surface p-8"
      >
        <h2 className="text-2xl font-bold text-foreground">צריכים עזרה?</h2>
        <p className="mt-2 max-w-xl text-muted">
          לא בטוחים מול איזה מוסד לפנות? נשמח ללוות אתכם אישית בתהליך מימוש
          הזכויות.
        </p>
        <a
          href="mailto:info@shelachem.co.il"
          className="mt-5 inline-flex items-center rounded-lg bg-primary-600 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-700"
        >
          דברו איתנו
        </a>
      </section>
    </Container>
  );
}
