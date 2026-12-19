# Contributing

## Every change goes through a pull request

Never commit or push directly to `main`. All changes, including small fixes, docs and data edits, land through a pull request.

1. Start from an up-to-date `main`:
   ```bash
   git switch main && git pull
   ```
2. Create a branch for the change, with a short descriptive name (for example `add-wiki-links` or `fix-rain-on-phones`):
   ```bash
   git switch -c <branch-name>
   ```
3. Make the change and commit it with a clear message.
4. Push the branch and open a pull request against `main`:
   ```bash
   git push -u origin <branch-name>
   gh pr create
   ```
5. Merge once it's reviewed. Delete the branch afterwards.

## Before opening a pull request

There's no build or test suite, so check the change by running it:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000> and hard refresh (Cmd+Shift+R). Use the preview options to reach the state you changed, for example `?city=london&time=18.5&weather=rain&focus=0`. Check a phone-sized window too if the change touches the layout or rendering.

In the pull request description, say what changed and how you checked it. Add a screenshot for visual changes.

## Specific changes

- **New landmark:** add it in `src/landmarks/` and add its entry in `src/data/landmark-links.js`, with the name spelled exactly the same.
- **New city:** add a profile in `src/data/cities.js` and its landmarks. Update the city list in `README.md`.
- **three.js:** update it with `./update-three.sh --update`, then check the app in a browser before committing.
- **Screenshots and GIFs in `docs/`:** regenerate them only when the look changes (see `README.md`).
