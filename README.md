# HOLLOW SOUND

A modern, professional portfolio website for theatrical sound designer Thess Holloway.

## Technology Stack

For this portfolio site, we chose the following technologies:

- Astro - Static site generator
- SolidJS - Reactive UI components
- Tailwind - Utility-first styling
- DaisyUI - Tailwind component library
- Bun - JavaScript runtime and package manager

## Adding Content

### Adding a New Production

1. Create a new markdown file in `src/content/productions/`
2. Add the playbill image to `public/images/productions/`
3. The production will automatically appear on the site

### Adding a New Page

1. Create a new markdown file in `src/content/pages/`
2. The page will automatically appear in the navigation if `showInNav: true`

## Development

```bash
bun install
bun dev
bun run build
bun preview
``````
