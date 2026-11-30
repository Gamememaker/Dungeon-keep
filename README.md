# Dungeon Keep: file guide

Put ALL these files side by side in your GitHub repo (no folders). `index.html` is the page GitHub Pages opens.

| File | What's inside | Edit it to... |
|---|---|---|
| `monsters.js` | One block per monster | add or tweak monsters |
| `heroes.js` | Enemy hero types and when they appear | add hero types, change wave rules |
| `lords.js` | Dungeon Lords (player classes) | add lords |
| `game.js` | Combat, waves, gold, difficulty numbers | change balance |
| `auto.js` | Auto-battle logic | change what Auto builds |
| `draw.js` | Everything drawn on the battlefield | change visuals |
| `ui.js` / `home.js` | Menus, shop, home screen | change screens |
| `art.js` | Loads the images | rarely needed |
| `auth.js` | Google login + cloud save (your Firebase settings are at the top) | rarely needed |
| `style.css` | Colours and layout | restyle |
| `img-*.webp` | All pictures | swap art |

## Add a monster (3 steps)
1. Make an animation sheet: 8 frames side by side (frames 1-4 = attack, 5-8 = walk), and a small square icon. Name them like `img-ogre.webp` and `img-ogre-icon.webp`.
2. Open `monsters.js`, copy the Slime or Imp block, paste it below the last monster (before `];`), and change the name, numbers and file names.
3. Upload the two images and `monsters.js` to GitHub.

Nothing else needs touching. A monster without art shows its emoji instead.

## Edit one file on GitHub (phone)
Open the file in your repo, tap the pencil, change it, tap Commit changes. Reload the game after about a minute.

## Add a lord
Open `lords.js`, copy a line, change it (there's an example in the comment at the top). The bonus (`dmg` or `hp`) and the skill (`sk`) are all in that one line. No other file needs editing.
