import type { Metadata } from "next";
import Container from "@/components/Container";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import { getPosts } from "@/lib/directus";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "בלוג",
  description:
    "מאמרים, מדריכים והסברים על מימוש זכויות רפואיות מול המוסדות השונים.",
};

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

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container className="py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          בלוג
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          מדריכים והסברים שיעזרו לכם להבין ולממש את הזכויות המגיעות לכם.
        </p>
      </header>

      <div className="mt-10">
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
            description="צרו פוסטים בקולקציית posts ב-Directus עם סטטוס published, והם יופיעו כאן אוטומטית."
          />
        )}
      </div>
    </Container>
  );
}
