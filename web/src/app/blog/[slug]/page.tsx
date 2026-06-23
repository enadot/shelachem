import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import { getPost, getPosts } from "@/lib/directus";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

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

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "פוסט לא נמצא" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const date = formatDate(post.published_date);

  return (
    <Container className="py-14">
      <nav className="mb-6 text-sm" aria-label="פירורי לחם">
        <Link href="/blog" className="text-primary-600 hover:text-primary-700">
          בלוג
        </Link>
        <span className="mx-2 text-muted" aria-hidden>
          /
        </span>
        <span className="text-muted">{post.title}</span>
      </nav>

      <article className="mx-auto max-w-2xl">
        <header className="border-b border-border pb-8">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>
          {date ? (
            <time
              className="mt-3 block text-sm text-muted"
              dateTime={post.published_date ?? undefined}
            >
              {date}
            </time>
          ) : null}
          {post.excerpt ? (
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {post.excerpt}
            </p>
          ) : null}
        </header>

        <div className="mt-8">
          {post.body ? (
            <Prose html={post.body} />
          ) : (
            <p className="text-muted">תוכן הפוסט יתווסף בקרוב.</p>
          )}
        </div>
      </article>
    </Container>
  );
}
