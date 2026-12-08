# Tic-Tac-Toe

A two-player browser game for people sharing one keyboard or mouse. X goes first, and the second player uses the numeral 0. Place three marks in a row, column, or diagonal to win. Filling the board without a winning line ends the round in a draw.

[Open the live demo on Vercel](https://adityagit-tic-tac-toe.vercel.app)

## Run locally

After cloning or downloading the repository, open `Tic Tac Toe/index.html` in a browser. The game uses plain HTML, CSS, and JavaScript and runs directly from disk.

If you prefer a local server, run this command from the repository root with Python 3 installed, then open [the local game](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory "Tic Tac Toe"
```

Select an empty square with the mouse, or use Tab to focus a square and Enter or Space to play it. **Reset** clears the board and returns the first move to X.

## Source files

| File | Purpose |
| --- | --- |
| [index.html](Tic%20Tac%20Toe/index.html) | Game board, turn indicator, and reset button |
| [script.js](Tic%20Tac%20Toe/script.js) | Turns, winning combinations, draws, and round resets |
| [style.css](Tic%20Tac%20Toe/style.css) | Board layout, controls, and winning line |
| [style2.css](Tic%20Tac%20Toe/style2.css) | Imports the main stylesheet for existing links |
