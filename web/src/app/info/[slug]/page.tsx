import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import { getInstitution, getInstitutions } from "@/lib/directus";

export const revalidate = 60;

export async function generateStaticParams() {
  const institutions = await getInstitutions();
  return institutions.map((inst) => ({ slug: inst.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/info/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const inst = await getInstitution(slug);
  if (!inst) return { title: "מוסד לא נמצא" };
  return {
    title: inst.name,
    description: inst.summary ?? undefined,
  };
}

export default async function InstitutionPage({
  params,
}: PageProps<"/info/[slug]">) {
  const { slug } = await params;
  const inst = await getInstitution(slug);

  if (!inst) notFound();

  return (
    <Container className="py-14">
      <nav className="mb-6 text-sm" aria-label="פירורי לחם">
        <Link href="/info" className="text-primary-600 hover:text-primary-700">
          מוסדות
        </Link>
        <span className="mx-2 text-muted" aria-hidden>
          /
        </span>
        <span className="text-muted">{inst.name}</span>
      </nav>

      <article>
        <header className="border-b border-border pb-8">
          <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
            מוסד
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {inst.name}
          </h1>
          {inst.summary ? (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {inst.summary}
            </p>
          ) : null}
        </header>

        <div className="mt-8">
          {inst.body ? (
            <Prose html={inst.body} />
          ) : (
            <p className="text-muted">תוכן מפורט יתווסף בקרוב.</p>
          )}
        </div>
      </article>
    </Container>
  );
}
