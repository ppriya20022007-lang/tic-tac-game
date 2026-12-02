let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newgame = document.querySelector("#newgame");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

// game state
let isOTurn = true;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];

// attach click listeners to boxes
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");

    // if box already contains text, ignore (extra safety)
    if (box.innerText !== "") return;

    if (isOTurn) {
      box.innerText = "O";
      isOTurn = false;
    } else {
      box.innerText = "X";
      isOTurn = true;
    }

    box.disabled = true;
    checkWinner();
  });
});

// reset / new game function
const resetGame = () => {
  isOTurn = true;
  enableBoxes();
  if (msgcontainer) msgcontainer.classList.add("hide");
  if (msg) msg.innerText = "";
};

// disable all boxes
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

// enable all boxes and clear text
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

// show winner message and disable further moves
const showWinner = (winner) => {
  if (msg) msg.innerText = `Congratulations, Winner is ${winner}`;
  if (msgcontainer) msgcontainer.classList.remove("hide");
  disableBoxes();
};

// check for a winner
const checkWinner = () => {
  for (let pattern of winpatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        console.log("Winner:", pos1);
        showWinner(pos1);
        return; // stop checking once we have a winner
      }
    }
  }

  // Optional: check for draw (all boxes filled and no winner)
  let allFilled = Array.from(boxes).every((b) => b.innerText !== "");
  if (allFilled) {
    if (msg) msg.innerText = "It's a draw!";
    if (msgcontainer) msgcontainer.classList.remove("hide");
    disableBoxes();
  }
};

// hook up reset/newgame buttons (use the same resetGame function)
if (newgame) newgame.addEventListener("click", resetGame);
if (resetbtn) resetbtn.addEventListener("click", resetGame);
