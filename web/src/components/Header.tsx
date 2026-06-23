import Link from "next/link";
import Container from "./Container";

const nav = [
  { href: "/", label: "בית" },
  { href: "/info", label: "מוסדות" },
  { href: "/blog", label: "בלוג" },
  { href: "/info#contact", label: "צור קשר" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-primary-600"
          aria-label="שלכם — לדף הבית"
        >
          שלכם
        </Link>
        <nav aria-label="ניווט ראשי">
          <ul className="flex items-center gap-1 text-sm font-medium sm:gap-2 sm:text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-2.5 py-2 text-foreground transition-colors hover:bg-primary-50 hover:text-primary-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
