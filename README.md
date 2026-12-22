# One Small Seed — SOW POW Stage Finder

Production-ready Next.js App Router application for the One Small Seed brand website and protected ten-question SOW POW Stage Finder.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production verification

```bash
npm run check
npm test
npm run build
npm start
```

`npm start` serves the completed production build at `http://localhost:3000`.

## Application architecture

- `app/(site)/` — shared brand-site layout and the homepage, method, about, resources, services, contact, and disclosure pages.
- `app/sow-pow-quiz/` — isolated route layout for the protected quiz at `/sow-pow-quiz`.
- `app/api/quiz-submit/` — secure submission route.
- `components/site/` — shared site header, footer, page patterns, forms, and scoped CSS Module design system.
- `components/quiz/` — interactive quiz, progress, preview, email form, confirmation, and stage artwork.
- `content/site-content.js` — reusable site navigation, SOW POW stages, Five Parts, and resource placeholders.
- `lib/quiz/` — shared questions, stages, scoring, and seven-stage SVG mapping.
- `lib/email/` — approved email template mapping, HTML/plain-text rendering, and Resend delivery.
- `lib/supabase.js` — server-side client for the existing `quiz_leads` table.
- `public/site/` — restrained local SVG icon, botanical, tree, and landscape assets.
- `public/` — existing PDF assets.

The legacy static entry files remain temporarily for migration review. Next.js serves the site through the App Router, not `index.html` or `devServer.js`.

The site shell and site CSS Module do not wrap the quiz. The original quiz stylesheet is loaded only by the `/sow-pow-quiz` route layout.

## Submission flow

The browser sends first name, email, and temporary answer indexes to `POST /api/quiz-submit`. The server:

1. Validates the request.
2. Recalculates the canonical SOW POW stage.
3. Inserts only `first_name`, `email`, and `stage` into `quiz_leads`.
4. Renders the approved stage-specific email.
5. Sends one message through Resend.
6. Returns `{ "success": true, "stage": number }` only after provider acceptance.

No answers or scores are persisted.

## Community setup

`/community` has a public directory and discussions restricted to approved members. Community owners review join requests and moderate discussions. Only accounts granted the site admin role can create communities.

1. Apply the community migration in `supabase/migrations/` to the intended Supabase project.
2. Set `NEXT_PUBLIC_COMMUNITY_SUPABASE_URL` and `NEXT_PUBLIC_COMMUNITY_SUPABASE_KEY` before building. Use the Supabase project URL and its publishable key (or legacy anonymous key). The community uses separate settings from the quiz.
3. In Supabase Auth, enable email sign-in, configure a sender for public email delivery, and allow the exact deployed `/community` URL as a redirect. Use the default magic-link template with `{{ .ConfirmationURL }}`. Add the local development redirect separately if needed.
4. After the first administrator signs in, copy their user ID from Supabase Auth. Insert that verified user ID into `public.community_admins (user_id)` using the Supabase SQL Editor. Reload the community page to see **Create a community**.

To verify a deployment, sign in with a separate member account, request access, and verify that the feed is inaccessible until the owner approves the request. Then post and reply as the member and verify that removing access closes the feed again.

## Environment variables

Server-only:

- `RESEND_API_KEY`
- `EMAIL_FROM`

Client-safe Supabase publishable configuration:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

The existing Supabase project values remain server-side migration fallbacks so the production connection is preserved. Never place `RESEND_API_KEY` in a `NEXT_PUBLIC_` variable.
