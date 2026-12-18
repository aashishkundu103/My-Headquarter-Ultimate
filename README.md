# My Headquarter — GitHub Edition

A full study application that runs from a **static GitHub Pages URL**. No Python server, Docker, Vercel, Render, API key, subscriptions or database setup required. Python and SQL run inside the browser using bundled WebAssembly/JavaScript runtimes.

## Deploy in 5 steps (free GitHub Pages)

1. Extract this ZIP fully into a folder. Inside, you should see **index.html**, course.js, main.js, style.css, the **runtime/** folder, and other files.
2. On GitHub, create a new **public** repository named `my-headquarter`. Leave the initialization boxes unchecked.
3. In the repository, click **uploading an existing file** (or Add file → Upload files). Drag the extracted **contents** into the uploader, including the runtime and workshops folders. Do not upload the ZIP itself. Commit to the `main` branch. Use GitHub Desktop if the web uploader does not retain folder structure or hidden files; ensure index.html is at the repo root.
4. Go to **Settings → Pages**. Under Build and deployment, select **Deploy from a branch** → **main** → **/(root)** → Save.
5. Wait for the Pages deployment to finish and open the URL in Settings → Pages, usually `https://YOUR-USERNAME.github.io/my-headquarter/`.

The packaged `.nojekyll` prevents Jekyll processing. It may be hidden on your computer; if missing after upload, use Add file → Create new file and enter `.nojekyll` as its name. All assets are relative paths, so a project repo subdirectory works.

GitHub instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Study order

- Career roadmap: placement-ready + July 2027 internship, ₹20L, ₹30L, ₹40L+ skill targets (not salary promises).
- Learning academy: 86 detailed chapters, 77 quick revision cards, MCA subject map (28 course paths), original worked examples, assignments, and public English-language lecture links. A few broader chapters share a lecture or full course.
- Practice studio: 220 independently written executable DSA companion problems with Python reference implementations, plus 18 Python/data/ML foundations (238 Python labs total, 776 fixtures). 120 SQL exercises (60 with common sample database, 60 with individually designed fixtures).
- Problem sheet: 280 public problem references (220 DSA and 60 SQL) and companion attempts. Links to public Striver sheets with independently curated paths, not a mirror of their premium problem list.
- Reported PYQs: 56 paraphrased prompts from 17 candidate interview reports, dated 2024–2026; company skill-fit tags are NOT the same thing as reported question attribution. Reports are anecdotal, not employer-verified.
- Projects, 16 role evidence cards, timed skill checks, interviews, application notes, syllabus map and revision tracking.
- Thapar MCA 2028 company eligibility and dates are not confirmed. Ask CILP and track actual notices. Link and role notes are a December 2026 research snapshot.

Try to solve before viewing the reference solution. Local fixtures do not reproduce every official judge's contract or hidden tests. Follow the source link to attempt the actual problem. The curriculum is not an exhaustive textbook or a guarantee of a specific job.

## Your progress and privacy

Progress, written notes, code, test outcomes, flags and mock interviews are saved automatically to browser storage at the site URL. IndexedDB holds an additional local mirror and daily snapshots. A public repository exposes the **site code/content**, not these local notes.

Use Progress → **Export everything** to save a JSON file reliably outside the browser. Use Restore JSON to move it from laptop to phone or to the new URL. If upgrading from a previous edition, export the old progress first and import it here. A browser may delete site storage, particularly in private/incognito mode. Changing device, browser, repo URL, or clearing site data can lose local access. There is no automatic cross-device sync; do not upload your personal progress files to GitHub.

For a local test only, if Python is installed, run `python -m http.server 8000` from this folder and open http://localhost:8000/. The Python server is optional and is not used on GitHub Pages. Opening index.html directly using file:// can block worker/runtime assets. Use the hosted HTTPS site instead.

Python loads a bundled runtime on the first run; wait for it. The optional `python check.py 1 answer.py` tests an answer locally without the browser. Project workshops are separate Python project examples to run in their own local environments.

Original study notes and exercises are provided with references for further learning. Third-party runtime licenses are included (runtime/ and LICENSE-*.txt). External websites, video availability and job listings can change.
