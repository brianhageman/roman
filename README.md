# Roman Survey Lab

Eight guided, AP-level physics missions built on the first images from NASA's Nancy Grace Roman Space Telescope (released December 7, 2026). Students earn a mission patch for every stage, save their progress to a file, and download a lab report to turn in.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `roman-survey-lab`).
2. Upload every file in this folder to the repository's main branch, keeping them all at the top level (`index.html` must not be inside a subfolder).
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/roman-survey-lab/`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page, styles and layout |
| `core.js` | Mission engine: checks, patches, save/load, lab reports |
| `m-*.js` | One file per mission |
| `teacher.js` | The password-locked answer key |
| `roman-explainer.mp4` | The 5-minute briefing video on the home page (720p, 9 MB) |
| `roman-explainer-poster.jpg` | The video's cover image |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Notes

- Student progress saves automatically in each student's browser. **Save progress** downloads a `.json` file they can reload on any computer with **Load**.
- The answer key link is at the bottom of every page. The password is stored only as a hash, but checking happens in the browser, so treat it as a light lock, not real security. Ask students to show their work on the lab report.
- Fonts load from Google Fonts. Everything else is self-contained, with no server or build step.
- Data labeled "simulated" on mission pages is modeled on published values for teaching. Not affiliated with NASA.
