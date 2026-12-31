# Portfolio redesign research and brief

## Goal
Create a memorable, recruiter-friendly developer portfolio for Akshat, using a cinematic portrait spotlight and clear evidence of full-stack, cloud and AI work. The supplied PDF describes dimensional presentation, responsive UX and smooth interactions.

## Reference and research
- [Instagram reference](https://www.instagram.com/reel/DcvIb1bsdpS/): portrait-led hero, light focused on the subject, dark surroundings, large editorial type, and minimal navigation. The reel is inspiration, not a template to copy.
- [Figma: web design trends](https://www.figma.com/resource-library/web-design-trends/): use an intentional visual identity, experimentation and accessibility rather than relying on gradients or motion alone.
- [Benjamin Looi portfolio](https://www.benjaminlooi.dev/projects/portfolio-2026): a pointer-responsive spotlight and focused project pages; disable pointer effects on mobile.
- [RemoteWorks portfolio trends](https://remoteworks.pro/blog/portfolio-design-trends-2026): make the person's role, best work and case studies easy to find and keep dark-theme text readable.
- [Interactive portfolio case study](https://www.webaly.net/work/caseymcvicker-interactive-portfolio): use responsive fallbacks for cursor-dependent interactions.

## Design direction
- Cinematic charcoal, warm white and restrained champagne highlights; one coherent system across the homepage, project pages, contact, navigation and footer.
- Large portrait under a soft spotlight, concise introduction and visible work/contact actions. A responsive layered scene provides depth without making content depend on animation.
- Project cards emphasize project identity, contribution, technologies and working case-study links. Experience, skills and credentials retain actual existing data.
- Apply subtle pointer light and elevation on fine-pointer devices. Respect reduced-motion preferences and provide keyboard-visible focus and touch-friendly controls.
- Preserve semantic headings, current routes, contact form, resume and social links. Avoid inventing career details.
- Music remains opt-in if an authorized, usable track is supplied; no inaccessible or copyrighted track is embedded.

## Implementation and verification
- Use the existing Next.js App Router and existing data; consult local Next.js docs before editing.
- Test lint, TypeScript, production build and desktop/mobile layout and interactions.
- QuadX Labs retainer details were supplied by the owner and added to the experience data.
