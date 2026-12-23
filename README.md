# Portfolio

Personal portfolio of an Information Technology student. It looks like a vintage paper invitation, with a modern layout and smooth animations that play as you scroll.

**Built with:** HTML, CSS and JavaScript, with no framework and no build step. The animations use [GSAP](https://gsap.com) with ScrollTrigger, and [Lenis](https://lenis.darkroom.engineering) for smooth scrolling.

## Run locally
Open `index.html` in a browser.

## Structure
```
index.html        page markup
css/styles.css    design tokens, layout, components
js/main.js        intro, scroll animations, filters, modal, form, countdown
assets/           favicon, images, résumé
```

## Editing content
- **Text:** in `index.html`. Replace anything in `[ brackets ]`.
- **Project case studies:** the `PROJECTS` list at the top of `js/main.js`.
- **Graduation date:** `data-date` on the `#countdown` section.
- **Contact form:** replace `YOUR_FORM_ID` in the form's `action` with a [Formspree](https://formspree.io) form ID.
