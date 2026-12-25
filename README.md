# Backend résumé

React + TypeScript with Vite. Requires Node 22.18 or later.

    npm install
    npm run dev      # development
    npm test         # checks the data and lists what still needs filling in
    npm run build    # generates dist/

## Editing the content

Everything lives in `src/data.ts`: profile, skills, jobs and projects, in Spanish and English.
Adding a project or a job means adding an entry. Update the title and description in `index.html` too.

A link wrapped in `[brackets]` renders as plain text. Don't publish with placeholders left: `npm test` lists them but doesn't block it.

## Publishing

On Netlify, using the settings in `netlify.toml`. The English version is at `/?lang=en`.
