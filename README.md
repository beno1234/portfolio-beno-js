# Beno Lopes Dias – Portfolio

Personal portfolio of **Beno Lopes Dias**, Systems Analyst and Software Developer based in São Paulo, Brazil.
Live at **https://portfolio-beno-js-8j11.vercel.app**

Bilingual (Portuguese / English) site with experience, skills, projects, education, downloadable resume and a contact form.

## Stack

- Next.js 15 (App Router) and React 19
- Tailwind CSS and Sass
- Lottie animations
- Nodemailer contact API route

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All text lives in `utils/data/`:

| File | Content |
| --- | --- |
| `personal-data.js` | Name, title, about text, links |
| `experience.js` | Work history (PT and EN) |
| `projects-data.js` | Projects (PT and EN) |
| `educations.js` | Education (PT and EN) |
| `skills.js` | Skills carousel |
| `i18n.js` | Interface labels in both languages |

Resumes are served from `public/Beno_Lopes_Dias_CV_Portugues.pdf` and `public/Beno_Lopes_Dias_CV_English.pdf`.

Based on the open-source Developer Portfolio template by Abu Said.
