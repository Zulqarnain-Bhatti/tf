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

- All portfolio copy, links and lists live in `src/content/portfolio.ts`; section components only lay them out. Why: content edits never touch layout, and facts stay in one auditable place.
- Each page section is its own file in `src/components/portfolio/`, composed in `Portfolio.tsx`. A section sets `data-nav="<nav id>"` so the navbar can highlight the menu item it belongs to. Why: sections outside the menu still map to a menu item.
- Animation uses `motion/react` through the helpers in `src/components/portfolio/motion.tsx` (`Reveal`, `LineMask`, `Magnetic`, `Tilt`). Put `whileInView` on an unclipped parent, never on an element hidden by `overflow-hidden`. Why: a clipped element never intersects, so it would stay hidden.
- Looping decoration is CSS keyframes from `src/styles.css`, which a global reduced-motion rule stops; `MotionConfig reducedMotion="user"` covers the rest. Why: one place enforces prefers-reduced-motion.
- Colors come only from the tokens in `src/styles.css` (`ink-*` for dark sections). No raw color utilities in components. Why: the palette is fixed by the owner.
- The logo is the inline SVG in `LogoMark.tsx` (traced from the original artwork) and `public/favicon.svg`. Why: it must take palette colors rather than its original red.
- Project links are data: add them to the `links` array of a project; an empty array renders no buttons. Why: no fake repository or demo URLs.
