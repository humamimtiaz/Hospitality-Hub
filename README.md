# Hospitality Hub — Frontend Portfolio Demo

Hospitality Hub is a responsive hotel/hospitality website originally developed as a PHP + MySQL project. This repository contains a **frontend-only demonstration** prepared for static hosting (such as GitHub Pages).

## Live demo features
- Responsive landing page and navigation
- Room catalogue with sample room information and pricing
- Room booking form with date validation
- Demo account registration and sign-in
- Local booking history
- Facilities, gallery and contact pages
- Contact form feedback

## Tech stack
- HTML5
- CSS3 (original project styles plus responsive demo styles)
- JavaScript
- Browser `localStorage` for demonstration data
- Original project image and font assets

## Run locally
No backend or package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local development server, you can also use the VS Code **Live Server** extension.

## GitHub Pages deployment
1. Create a GitHub repository and upload the contents of this folder.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Important demo limitations
This is not a production booking system:
- No PHP, MySQL, server, API or real authentication is connected.
- Account, booking and contact-form data are stored only in the current browser using `localStorage`.
- Data is not shared between devices or browsers and can be cleared by clearing browser storage.
- A demo booking does not reserve a real hotel room and no message is emailed.
- Passwords in this demonstration are stored in browser storage. **Do not use a real or reused password.**
- The original PHP/MySQL source and SQL database dump are intentionally not included in this static demo repository. Review and sanitize the original database dump and credentials before publishing any backend source.

## Project structure
- `index.html` — landing page
- `rooms.html` — room catalogue
- `book-room.html` — demo booking flow
- `my-bookings.html` — local booking history
- `login.html`, `signup.html` — demo account flow
- `services.html`, `gallery.html`, `contact.html` — supporting pages
- `css/`, `js/`, `images/`, `fonts/` — styles, scripts and assets

## Credits
The website is based on the Hospitality Hub academic project. Room descriptions, rates and interactions in this static showcase are sample/demo content.
