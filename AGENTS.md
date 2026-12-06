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

## Project architecture
- Keep artwork and catalogue content in a shared browser-safe content module; gallery and storefront views consume the same records to avoid mismatched editions.
- Use distinct TanStack content routes within the root shared navigation and footer; each leaf supplies its own metadata for direct visits and sharing.
- Store image references as Lovable asset pointers and render the original exhibition image at its intrinsic aspect ratio; this keeps media external and preserves source integrity.
- Payhip is the sole store: shop CTAs link to PAYHIP_STORE_URL in src/lib/art-content.ts (disabled while empty); no on-site catalogue or checkout, so nothing can mislead buyers.
- Contact uses a validated mailto to the studio email and says the visitor sends it; never claim the site delivered a message.
- Serve the fixed catalogue ZIP from public/downloads with a same-origin download link; this keeps downloads reliable without browser ZIP dependencies.
