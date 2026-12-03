# Skill Path

A learning-roadmaps web app with login/sign-up, progress tracking, streaks and stats.
Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it in VS Code
1. Unzip the folder, then in VS Code use File > Open Folder and pick `skillpath`.
2. Install the Live Server extension (VS Code will suggest it).
3. Right-click `index.html` and choose "Open with Live Server".
   (You can also just double-click `index.html` to open it in a browser.)

## Structure
- `index.html`: page shell
- `css/styles.css`: all styling (light/dark themes, animations)
- `js/app.js`: app logic (auth, paths, explore, stats)
- `.vscode/`: recommended editor settings

## Notes
- Accounts, passwords and progress are stored in the browser's localStorage. This is a demo login, not secure.
- To add roadmaps, edit the `CATALOG` array at the top of `js/app.js`.
