# Little Lemon — Table Booking React Capstone

A responsive React demo of a Little Lemon table-booking experience, created as an educational capstone project.

> **Important:** This is a fictional, front-end-only booking demonstration. Submitting the form validates the details and displays a **demo confirmation**. It does **not** check live restaurant availability, contact a restaurant, create a real reservation, store customer information, or send email. Avoid entering real personal information while testing.

## Features

- Semantic HTML: landmark regions, headings, navigation, labelled fieldsets and form controls
- Responsive page layout with Little Lemon-inspired colours
- Preferred date, time, party size, occasion and contact information
- Client-side validation with meaningful inline error messages
- Guards against past dates, impossible dates, late same-day time slots, invalid emails, invalid phone numbers and oversized parties
- Visible demo confirmation and option to restart the form
- Keyboard-friendly controls, focus styles, error announcements and reduced-motion support
- Unit and UI tests with Vitest and React Testing Library
- GitHub Actions for test/build checks

## Requirements

- Node.js **20.19+** (Node 22 recommended)
- npm
- Internet access for initial `npm install` unless packages are already cached

## Run locally

```bash
npm install
npm start
```

Open the local URL shown in the terminal (typically http://localhost:5173/).

Alternate command: `npm run dev`.

## Run tests and build

```bash
npm test
npm run build
npm run preview
```

`npm run build` creates a `dist/` folder. `npm run preview` lets you view the built site locally.

## Manual testing checklist

1. Click **Book a table** in the header; it should scroll to the form.
2. Submit the empty form; field-level errors should appear and focus should move to the first invalid field.
3. Choose a past date; the form should refuse to submit.
4. Choose a date within 90 days, a preferred time, and a guest count from 1–8.
5. Try invalid email `abc` or phone `12`; each should show a helpful error.
6. Enter valid mock details and submit; a demo confirmation should appear.
7. Confirm the notice explains that **no real restaurant booking was made**.
8. Choose **Start a new demo booking**; the form should reset.
9. Test a narrow mobile viewport and keyboard-only navigation.
10. Check tests with `npm test`, then verify production build with `npm run build`.

## Source map

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Page sections and layout |
| `src/components/Header.jsx` | Responsive navigation |
| `src/components/BookingForm.jsx` | Controlled form, validation UI and submit handler |
| `src/components/BookingConfirmation.jsx` | Demo confirmation summary |
| `src/utils/reservations.js` | Pure validation and date/time helpers |
| `src/utils/reservations.test.js` | Unit tests for validation and edge cases |
| `src/components/BookingForm.test.jsx` | React Testing Library integration tests |
| `src/styles.css` | Responsive styling and focus states |
| `.github/workflows/ci.yml` | GitHub test/build checks |

## How to publish to GitHub

1. Create an **empty public** GitHub repository called `little-lemon-react-capstone`.
2. In the terminal inside this project directory, run:

```bash
git init
git add .
git commit -m "Build Little Lemon React booking capstone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/little-lemon-react-capstone.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your real GitHub username. If the repository was already created with a README or other content, clone it and add the project files there instead of force-pushing.

3. Visit the repository and confirm `src/`, `public/`, `README.md`, `package.json`, and `.github/` are present.
4. Open **Actions** on GitHub and check whether the test/build workflow succeeds. If it fails, fix the issue and push again.
5. On Coursera **My submission**, enter a descriptive project title and paste the **GitHub repository URL**, not the ZIP URL.
6. Use **Preview**, then **Submit**, and complete the two peer reviews required by the assignment.

## Rubric mapping

| Coursera criterion | Where addressed |
| --- | --- |
| UX/UI implementation | Landing page, navigation, form and feedback states |
| Accessibility | Semantic landmarks, labels, aria-invalid, focus styling, fieldset/legend |
| Unit tests | `src/utils/reservations.test.js`, `src/components/BookingForm.test.jsx` |
| Functional booking and validation | `BookingForm.jsx`, `reservations.js` |
| Semantics and responsive layout | `App.jsx`, `styles.css` |
| Git repository | Follow GitHub setup steps above (must be completed by learner) |
| Maintainable code and comments | Component structure and helper module |
| Edge cases and error messages | Validation logic and error UI |
| README and setup instructions | This file |

## Known limitations and proposed next steps

This project is **not a production reservation system**. A real deployment would require an availability service, secure backend reservation API, data protection and authentication/abuse controls where appropriate, transactional confirmation, and email/SMS notifications. Do not present demo success as an actual booking.

The starter dependencies are declared in `package.json`. The ZIP intentionally omits `node_modules/` and any build output.
