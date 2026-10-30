# portfolio-neeraja-anil

Personal portfolio of Neeraja P, Software Development Engineer (backend, FinTech).

Live site: https://neeraja-anil.netlify.app/

## Updating content

All text (summary, metrics, experience, skills, projects, education and links) lives in
[`src/data/resume.js`](src/data/resume.js). The downloadable resume is `public/Neeraja_P_Resume.pdf`.

## Development

```bash
npm install
npm start       # dev server on http://localhost:3000
npm run build   # production build in ./build
```

The contact form uses [EmailJS](https://www.emailjs.com/). Set these in `.env` (and in Netlify's environment settings):

```
REACT_APP_SERVICE_ID=...
REACT_APP_TEMPLATE_ID=...
REACT_APP_PUBLIC_KEY=...
```
