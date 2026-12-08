const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const squares = Array.from(document.querySelectorAll(".box"));
const marks = squares.map((square) => square.querySelector(".boxtext"));
const info = document.querySelector(".info");
const line = document.querySelector(".line");
const resetButton = document.querySelector("#reset");
let turn = "X";

function setMark(index, mark) {
  marks[index].textContent = mark;
  const row = Math.floor(index / 3) + 1;
  const column = (index % 3) + 1;
  squares[index].setAttribute("aria-label", `Row ${row}, column ${column}, ${mark || "empty"}`);
}

function drawWinningLine([start, , end]) {
  const column = start % 3;
  const row = Math.floor(start / 3);
  const dx = (end % 3) - column;
  const dy = Math.floor(end / 3) - row;

  // Anchor at the first square's center and extend to the last square's center.
  line.style.left = `${((column + 0.5) / 3) * 100}%`;
  line.style.top = `${((row + 0.5) / 3) * 100}%`;
  line.style.transform = `translateY(-50%) rotate(${Math.atan2(dy, dx)}rad)`;
  line.style.width = `${(Math.hypot(dx, dy) / 3) * 100}%`;
}

function playSquare(index) {
  if (squares[index].disabled) {
    return;
  }

  setMark(index, turn);
  squares[index].disabled = true;
  const win = winningLines.find((indices) =>
    indices.every((i) => marks[i].textContent === turn)
  );

  if (win) {
    drawWinningLine(win);
    info.textContent = `${turn} Won`;
    squares.forEach((square) => {
      square.disabled = true;
    });
  } else if (squares.every((square) => square.disabled)) {
    info.textContent = "Draw";
  } else {
    turn = turn === "X" ? "0" : "X";
    info.textContent = `Turn for ${turn}`;
  }
}

function resetRound() {
  turn = "X";
  squares.forEach((square, index) => {
    square.disabled = false;
    setMark(index, "");
  });
  line.style.width = "0";
  info.textContent = `Turn for ${turn}`;
}

squares.forEach((square, index) => {
  square.addEventListener("click", (event) => {
    playSquare(index);
    if (event.detail !== 0) return;

    const nextSquare = squares.slice(index + 1).find((square) => !square.disabled)
      ?? squares.find((square) => !square.disabled)
      ?? resetButton;
    nextSquare.focus();
  });
});
resetButton.addEventListener("click", (event) => {
  resetRound();
  if (event.detail === 0) squares[0].focus();
});
resetRound();
