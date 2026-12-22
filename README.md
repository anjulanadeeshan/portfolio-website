# Anjula Nadeeshan: portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Motion and MDX.

![Home page](docs/home.png)

## Run it

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

If Windows Application Control blocks Next's native compiler, the npm scripts switch to the WebAssembly one automatically. It is slower.

## Update the content

| To change | Edit |
| --- | --- |
| Name, links, photo | `content/site.ts` |
| Projects | `content/projects.ts`, plus `content/case-studies/<slug>.mdx` and `public/projects/<slug>/` |
| Timeline | `content/experience.ts` |
| Certificates | `content/certificates.ts` (the section is hidden while the list is empty) |
| Tech stack | `content/skills.ts` (skills strip) and `content/stack.ts` (architecture diagrams) |
| CV | replace `public/cv/Anjula-Nadeeshan-CV.pdf` and rebuild |

The CV buttons stay hidden until that PDF exists. `/cv.pdf` is the short link to it. Keep the home address and ID numbers out of the file.

## Deploy

Import the repository into Vercel and set the variables in `.env.example`. Without `RESEND_API_KEY` the contact form shows an error that points visitors to email.

## Before launch

- [ ] Check the wording of every case study and timeline entry
- [ ] Set up Resend and send a test message
- [ ] Connect the domain and set `NEXT_PUBLIC_SITE_URL`
- [ ] Lighthouse mobile 90+ on the deployed site
