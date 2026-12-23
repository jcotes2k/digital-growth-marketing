# AGENTS.md

- Every edge function that acts for a user calls `requireUser(req)` from `supabase/functions/_shared/auth.ts` right after the OPTIONS check and takes the user id from it, never from the request body. Why: functions deploy with `verify_jwt = false`, so the code is the only gate.
- Public payment webhooks never trust the notification body: they confirm the payment through `_shared/epayco-verify.ts` and apply each payment reference once. Why: anyone can POST to a webhook URL.
- Plan prices live only in `supabase/functions/_shared/plans.ts`; commissions go through `_shared/affiliate.ts`. Why: duplicated copies drifted apart.
- Tools shown on the home page are registered as `React.lazy` imports in `src/components/home/PhaseView.tsx`; secondary pages are lazy in `src/App.tsx`. Why: keeps the initial download small.
- AI-generated HTML is rendered only through `DOMPurify.sanitize`. Why: model output is untrusted.
- Agent icons resolve through `src/lib/agent-icons.ts`; never `import * as Icons from "lucide-react"`. Why: it bundles every icon.
- Large features split as: logic in a `use-*.ts(x)` hook, view pieces in a subfolder of `src/components/` receiving the hook result.
