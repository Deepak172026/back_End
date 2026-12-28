# Codefolio

A React and Tailwind CSS portfolio for the daily exercises in the sibling `js` and `react` folders.

## Run locally

From `D:\\backendMern\\portfolio`:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. To check a production build, run `npm run build` followed by `npm run preview`.

## How previews work

- JavaScript output runs the original HTML in an isolated frame and displays console messages.
- JavaScript Days 7 and 8 contain commented examples. The output panel offers selected examples as runnable previews while preserving the original files.
- React previews load the original day applications with in-memory routing. Day 11 is a local practice demo. Use fictional details.
- Source code is read from the sibling folders at build time. Keep those folders alongside `portfolio` when building.

## Add a day

Add the exercise in its usual folder, then add its title, description and topics to `src/data.js`. The file discovery in `src/files.js` finds the matching source automatically.

For static hosting, configure the host to serve `index.html` for routes such as `/task/react/6`.
