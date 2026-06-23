/*
  Prose — רינדור תוכן WYSIWYG (HTML) מ-Directus.
  הסגנונות מוגדרים ב-globals.css תחת .prose עם טיפוגרפיה עברית ו-RTL.
*/
export default function Prose({ html }: { html: string | null | undefined }) {
  if (!html) return null;
  return (
    <div
      className="prose max-w-none"
      // התוכן מגיע מ-CMS מהימן (עורכי התוכן שלנו).
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
