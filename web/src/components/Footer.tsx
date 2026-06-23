import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xl font-extrabold text-primary-600">שלכם</div>
          <p className="mt-1 max-w-sm text-sm text-muted">
            עוזרים לכם לממש זכויות רפואיות — בפשטות ובלי בירוקרטיה.
          </p>
        </div>
        <nav aria-label="ניווט תחתון">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
            <li>
              <Link href="/info" className="hover:text-primary-700">
                מוסדות
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-primary-700">
                בלוג
              </Link>
            </li>
            <li>
              <Link href="/info#contact" className="hover:text-primary-700">
                צור קשר
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
      <div className="border-t border-border">
        <Container className="py-4 text-center text-xs text-muted">
          © {year} שלכם. כל הזכויות שמורות.
        </Container>
      </div>
    </footer>
  );
}
