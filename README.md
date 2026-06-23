# שלכם — אתר תוכן (Monorepo)

אתר תוכן בעברית (RTL) לחברת **שלכם**, שעוזרת לממש זכויות רפואיות.
מטרת-העל: **מהירות** ו**הוספת דפים דרך ה-CMS בלי לגעת בקוד** — פוסטים בבלוג
ודפי מוסדות (למשל `/info/btl`) נוצרים ישירות ב-Directus.

## ארכיטקטורה

```
.
├── cms/   — Directus 11 + PostgreSQL 16 (headless CMS, רץ ב-Docker)
└── web/   — Next.js (App Router, TypeScript, Tailwind v4) — הפרונט
```

- **CMS**: Directus משמש לניהול התוכן. קולקציות: `institutions`, `posts`.
- **Web**: Next.js שולף תוכן דרך `@directus/sdk` (Server Components + ISR).
  מרנדר רק פריטים עם `status = published`. אם ה-CMS כבוי — מוצגים
  **empty states** במקום כשל.

---

## הרצה

### 1. ה-CMS (Directus)

```bash
cd cms
cp .env.example .env        # ערכו את הסודות (SECRET, סיסמאות וכו')
docker compose up -d        # מרים Directus + Postgres
```

- Studio: http://localhost:8055
- התחברו עם `ADMIN_EMAIL` / `ADMIN_PASSWORD` שהגדרתם ב-`.env`.

#### הגדרת הקולקציות ב-Studio

צרו שתי קולקציות עם השדות הבאים (Data Model):

**`institutions`**

| שדה | סוג |
| --- | --- |
| `id` | Primary Key |
| `status` | String (ברירת מחדל `draft`; השתמשו ב-`published`) |
| `sort` | Integer |
| `name` | String |
| `slug` | String |
| `summary` | Text |
| `body` | WYSIWYG (HTML) |

**`posts`**

| שדה | סוג |
| --- | --- |
| `id` | Primary Key |
| `status` | String |
| `title` | String |
| `slug` | String |
| `excerpt` | Text |
| `body` | WYSIWYG (HTML) |
| `published_date` | Timestamp |

#### הרשאות קריאה ציבורית

כדי שהאתר יוכל לקרוא תוכן בלי טוקן, תנו ל-**Public role** הרשאת `read`
על `institutions` ו-`posts` (אפשר לסנן ל-`status = published`).
לחלופין צרו Static Token והכניסו אותו ל-`DIRECTUS_TOKEN` ב-`web/`.

### 2. האתר (Next.js)

```bash
cd web
cp .env.local.example .env.local   # DIRECTUS_URL + DIRECTUS_TOKEN (הטוקן אופציונלי)
npm install
npm run dev                        # http://localhost:3000
```

build לפרודקשן:

```bash
npm run build && npm run start
```

> האתר נבנה ועולה גם כש-Directus כבוי — שגיאות fetch נתפסות ומוחזר empty state.

---

## משתני סביבה

### `web/.env.local`

| משתנה | תיאור |
| --- | --- |
| `DIRECTUS_URL` | כתובת ה-API של Directus (ברירת מחדל `http://localhost:8055`) |
| `DIRECTUS_TOKEN` | Static Token — **אופציונלי**. ריק = גישה ציבורית בלי auth |

### `cms/.env`

ראו `cms/.env.example` — `SECRET`, פרטי DB, `ADMIN_EMAIL`/`ADMIN_PASSWORD`,
`PUBLIC_URL`. **placeholders בלבד — אל תכניסו סודות אמיתיים ל-git.**

---

## נתיבים (Routes)

| נתיב | תיאור |
| --- | --- |
| `/` | דף בית — hero, הסבר, CTA, מוסדות ופוסטים אחרונים |
| `/info` | רשימת כל המוסדות |
| `/info/[slug]` | דף מוסד בודד (למשל `/info/btl`) |
| `/blog` | רשימת פוסטים |
| `/blog/[slug]` | פוסט בודד |

כל דפי ה-`[slug]` משתמשים ב-`generateStaticParams` + ISR
(`revalidate = 60`) — תוכן חדש מ-Directus מופיע אוטומטית בלי deploy.
