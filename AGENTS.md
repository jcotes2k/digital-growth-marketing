# AGENTS.md

- Every edge function that acts for a user calls `requireUser(req)` from `supabase/functions/_shared/auth.ts` right after the OPTIONS check and takes the user id from it, never from the request body. Why: functions deploy with `verify_jwt = false`, so the code is the only gate.
- Public payment webhooks never trust the notification body: they confirm the payment through `_shared/epayco-verify.ts` and apply each payment reference once. Why: anyone can POST to a webhook URL.
- Plan prices live only in `supabase/functions/_shared/plans.ts`; commissions go through `_shared/affiliate.ts`. Why: duplicated copies drifted apart.
- Tools shown on the home page are registered as `React.lazy` imports in `src/components/home/PhaseView.tsx`; secondary pages are lazy in `src/App.tsx`. Why: keeps the initial download small.
- AI-generated HTML is rendered only through `DOMPurify.sanitize`. Why: model output is untrusted.
- Agent icons resolve through `src/lib/agent-icons.ts`; never `import * as Icons from "lucide-react"`. Why: it bundles every icon.
- Large features split as: logic in a `use-*.ts(x)` hook, view pieces in a subfolder of `src/components/` receiving the hook result.
- Every edge function behind a paid tool calls `requirePlan(auth.userId, '<plan>')` from `_shared/plan-guard.ts` right after `requireUser`. Why: the on-screen lock alone can be bypassed by calling the function directly.
- Browser code never writes plan, trial or affiliate money fields: subscriptions change only through payment webhooks or the `activate_trial` / `expire_my_trial` database functions. Why: a row the user can edit is a plan the user can grant themselves.
- Public pages (tools, blog, about, legal) wrap in `PublicLayout` from `src/components/site/` and set their head with `usePageMeta`; blog articles are Markdown files in `src/content/blog/posts/` listed in `src/content/blog/posts.ts`, tool pages are entries in `src/content/tools.ts`, and every new public URL is added to `public/sitemap.xml`, `public/llms.txt` and the `<noscript>` links in `index.html`. Why: the site has no server rendering, so those files are what crawlers without JavaScript see.
- Contact details and the site address are written only in `src/lib/site.ts` (plus the static `index.html`). Why: one place to change them.
- The public landing lives in `src/components/landing/`; its FAQ text is duplicated in `index.html` (FAQPage JSON-LD and `<noscript>`) and must change together. Why: crawlers that do not run JavaScript read only `index.html`.
