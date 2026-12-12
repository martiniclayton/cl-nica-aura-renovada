<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Page sections and shared pieces live in `src/components/aura/`; copy and contact data in `content.ts`. Why: one place to edit text.
- Design tokens and the `type-*` fluid type utilities live in `src/styles.css`; components use them, never hard-coded colors or ad-hoc heading sizes. Why: keeps proportions consistent.
- Booking opens through `useBooking().openBooking(treatment?)` from `booking.tsx`; requests go to WhatsApp via `buildWhatsAppUrl`. Why: single booking entry point.
- The specialties filter is the `categoria` search param on `/`. Why: filters live in the URL.
- Every image and video the site shows is a real file in `public/media/`, referenced as `/media/<name>`; never a CDN pointer (`.asset.json`). Why: the owner hosts the site outside Lovable (e.g. Netlify), where CDN pointers do not load.
- Banner backgrounds use `ParallaxImage` (`parallax-image.tsx`) under a `bg-scrim-*` overlay; bright photos take `bg-scrim-strong`. Why: white text must stay readable and the motion must respect reduced-motion.
- Looping strips use `Marquee` (`marquee.tsx`): CSS loop with a pause button, off under reduced motion. Why: moving content must be stoppable.
- Header links live in `HEADER_LINKS` (`content.ts`), rendered by `SiteNav`, which turns frosted once the page scrolls. Why: one nav source.
- `Marquee` takes `draggable` for strips visitors can drag (script-driven loop that pauses while dragging); plain strips stay CSS-only. Why: drag needs a controllable offset.
- Example data the owner must replace (reviews, doctor, clinic photos, address) lives in `content.ts` under a `TROCAR:` comment. Why: one searchable marker for placeholders.
- The top bar shows only `HEADER_LINKS` with `inline: true` (from `xl`); the menu button lists all of them at every width. Why: ten links do not fit in one row.
- The institutional block (statement + `DIFFERENTIALS`) lives inside `ClinicTour`, below the photos, and keeps the `#sobre-clinica` anchor; there is no separate About section. Why: avoids repeating the doctor profile.
- Scroll reveal is class-based: `.reveal` (fade up), `.reveal-mask` (mask), `.reveal-group` (children reveal together), staggered with `revealDelay(ms)`; `useScrollReveal()` in the page drives it once per element, CSS in `src/styles.css`. Why: one motion system, content stays visible without script or with reduced motion.
