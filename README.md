# Aimae's little bird journal

A personal school project about Aimae Castillo's love for birds. It has six expandable bird cards, bird facts, beginner tips, a portrait, a faint bird watermark and a light/dark theme that remembers the visitor's choice.

Built with plain HTML, CSS and vanilla JavaScript. The page runs without a build step. Card details also work with JavaScript disabled. Google Fonts have local system fallbacks.

## Run locally

Open index.html in your browser, or serve this folder with Python.

    python3 -m http.server 8000

Visit http://localhost:8000. VS Code Live Server also works.

## Personalize before submission

- Confirm the display name Aimae Castillo. It was inferred from the supplied filename and email.
- Replace the three bracketed notes in About with real personal details and a real birdwatching memory.
- Replace [section] and [School name] in the footer.
- Confirm the contact email castilloaimae13@gmail.com and GitHub username meiiinggg-ctrl.
- Keep credits.md with the project to preserve photo attribution and licenses.
- Check your professor's complete rubric for any additional required sections.

## Included image filenames

All seven images are already in the downloadable project. Keep these exact lowercase names.

- images/profile.jpg
- images/philippine-eagle.jpg
- images/tarictic-hornbill.jpg
- images/eurasian-tree-sparrow.jpg
- images/collared-kingfisher.jpg
- images/yellow-vented-bulbul.jpg
- images/zebra-dove.jpg

The kingfisher image is reused for the watermark. Bird photographs are credited in credits.md. The portrait was supplied for the project.

## Push to GitHub

1. Sign in to the classmate's GitHub account, meiiinggg-ctrl.
2. Create a public repository named castillo-final-project.
3. Leave the repository initialization options empty if you are pushing the folder using Git.
4. Open a terminal inside the extracted castillo-final-project folder and run the commands below.

    git init
    git add index.html style.css script.js README.md credits.md images
    git commit -m "Build my bird journal final project"
    git branch -M main
    git remote add origin https://github.com/meiiinggg-ctrl/castillo-final-project.git
    git push -u origin main

For the web interface, use Add file, then Upload files. Upload the files and the images folder together. index.html must be at the repository root.

## Deploy on Vercel

1. Sign in to Vercel and choose Add New, then Project.
2. Import meiiinggg-ctrl/castillo-final-project.
3. Use the project name castillo-final-project and framework preset Other.
4. Keep the repository root as the root directory. Leave the build and install commands empty.
5. Deploy, then check Settings, Domains for castillo-final-project.vercel.app.
6. If that address already belongs to the hosted copy, use its existing Vercel project or arrange a project transfer with its owner before importing another copy.
7. Open the final site on a phone. Test every bird card, the navigation, the email link and both color themes.

Submit the GitHub repository URL and live Vercel URL in the locations specified by your professor.
