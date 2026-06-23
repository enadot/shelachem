import {
  createDirectus,
  rest,
  staticToken,
  readItems,
  readItem,
} from "@directus/sdk";

/* ===== Schema types — תואם לקולקציות שמוגדרות ב-Directus Studio ===== */

export interface Institution {
  id: string;
  status: string;
  sort: number | null;
  name: string;
  slug: string;
  summary: string | null;
  body: string | null;
}

export interface Post {
  id: string;
  status: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string | null;
  published_date: string | null;
}

export interface Schema {
  institutions: Institution[];
  posts: Post[];
}

/* טיפוסים לתצוגות רשימה — בלי שדה ה-body הכבד */
export type InstitutionListItem = Pick<
  Institution,
  "id" | "status" | "sort" | "name" | "slug" | "summary"
>;

export type PostListItem = Pick<
  Post,
  "id" | "status" | "title" | "slug" | "excerpt" | "published_date"
>;

/* ===== Client ===== */

const DIRECTUS_URL = process.env.DIRECTUS_URL ?? "http://localhost:8055";
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN ?? "";

function makeClient() {
  const base = createDirectus<Schema>(DIRECTUS_URL);
  // TOKEN אופציונלי — אם ריק, ניגשים בלי auth (תוכן ציבורי בלבד).
  const withAuth = DIRECTUS_TOKEN
    ? base.with(staticToken(DIRECTUS_TOKEN))
    : base;
  return withAuth.with(rest());
}

export const directus = makeClient();

/*
  כל הקריאות עטופות ב-try/catch ומחזירות ערך ריק/ברירת מחדל,
  כדי שה-build וה-runtime לא ייכשלו כש-Directus עוד לא רץ → empty state.
*/

export async function getInstitutions(): Promise<InstitutionListItem[]> {
  try {
    return await directus.request(
      readItems("institutions", {
        filter: { status: { _eq: "published" } },
        sort: ["sort", "name"],
        fields: ["id", "status", "sort", "name", "slug", "summary"],
        limit: -1,
      }),
    );
  } catch {
    return [];
  }
}

export async function getInstitution(
  slug: string,
): Promise<Institution | null> {
  try {
    const items = await directus.request(
      readItems("institutions", {
        filter: { status: { _eq: "published" }, slug: { _eq: slug } },
        limit: 1,
      }),
    );
    return items[0] ?? null;
  } catch {
    return null;
  }
}

export async function getPosts(limit = -1): Promise<PostListItem[]> {
  try {
    return await directus.request(
      readItems("posts", {
        filter: { status: { _eq: "published" } },
        sort: ["-published_date"],
        fields: [
          "id",
          "status",
          "title",
          "slug",
          "excerpt",
          "published_date",
        ],
        limit,
      }),
    );
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const items = await directus.request(
      readItems("posts", {
        filter: { status: { _eq: "published" }, slug: { _eq: slug } },
        limit: 1,
      }),
    );
    return items[0] ?? null;
  } catch {
    return null;
  }
}

// נשמר ל-imports עתידיים של פריט בודד לפי id במידת הצורך.
export { readItem };
