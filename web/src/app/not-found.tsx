import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center py-28 text-center">
      <span className="text-5xl font-extrabold text-primary-600">404</span>
      <h1 className="mt-4 text-2xl font-bold text-foreground">
        העמוד לא נמצא
      </h1>
      <p className="mt-2 max-w-md text-muted">
        ייתכן שהקישור שגוי או שהתוכן הוסר. אפשר לחזור לדף הבית ולהמשיך משם.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-primary-600 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-700"
      >
        חזרה לדף הבית
      </Link>
    </Container>
  );
}
