# Minimalist Editorial Software Engineer Portfolio

A zero-build, Swiss-inspired editorial light portfolio built with semantic HTML, CSS, and Vanilla JavaScript.

## Structure

- `index.html` — All 5 sections (`01 About`, `02 Work`, `03 Stack`, `04 Experience`, `05 Contact`) and the interactive Case Study modal.
- `css/styles.css` — Swiss-inspired editorial grid, typography, responsive layout, and reveal transitions.
- `js/main.js` — Project category filtering, Case Study modal data & controls, active nav highlighting, clipboard copy, and contact form validation.

## Preview Locally

You can open `index.html` directly in any browser, or run a lightweight local server:

```powershell
# Using Python (if installed)
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Customizing Your Content

1. **Identity & Bio (`index.html`)**: Replace `Jordan Vance`, `JV`, `hello@jordanvance.dev`, location, and social links with your own details.
2. **Projects & Case Studies (`index.html` + `js/main.js`)**: Update the project cards in `#work` and matching entries inside `CASE_STUDIES` in `js/main.js`.
3. **Skills & Experience (`index.html`)**: Update the 4-column matrix in `#stack` and timeline entries in `#experience`.
4. **Live Contact Form**: Because this is a static site, the contact form validates inputs and shows a confirmation message on the client. To receive emails directly:
   - Add a `fetch(...)` POST request to a form endpoint (such as Formspree or Web3Forms) inside the `submit` handler in `js/main.js`, or
   - Add `netlify` / `action="..."` attributes if deploying to Netlify or another static host with form handling.
