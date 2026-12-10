# Nesfield Group website

## Before deploying
Put your six image files in `client/public/images/` with these exact names
(they were previously served by Manus and are not in the source zip):

- nesfield_group_hero_landscape_621221a9.png
- nesfield_group_logo_heritage_beeb55ef.png
- nesfield_group_monogram_only_be32f147.png
- nesfield_group_logo_garden_lion_0b4ee8d3.png
- nesfield_group_symbol_tagline_patiENCE_a6921968.png
- nesfield_group_lion_overlay_d625e32d.png

## Cloudflare Pages settings
- Push the whole project root (not just `client/`) to GitHub
- Framework preset: None
- Build command: `pnpm install && pnpm build`
- Build output directory: `dist/public`
- Environment variable: `NODE_VERSION` = `20`

## Local
`pnpm install` then `pnpm dev`
