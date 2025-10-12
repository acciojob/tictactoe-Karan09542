//your JS code here. If required.
const form = document.querySelector("form");
const player1= document.getElementById("player-1");
const player2= document.getElementById("player-2");

const board = document.getElementById("board")
const boxes = [...document.querySelectorAll(".block")];
const messageBox = document.querySelector(".message");
const restart = document.getElementById("restart")

function handleSubmit(e){
    e.preventDefault()
    if(!player1.value.trim() || !player2.value.trim()){
        alert("Please, provides your name")
        return;
    }else {
        board.style.display = "grid";
        form.hidden = true;
        showTurn()
    }
}
form.addEventListener("submit", handleSubmit)

let isPlayerOne = true;
let isGameOver = false;

function decorator(str){
    return str.slice(0,1).toUpperCase() + str.slice(1)
}
function showTurn(){
    const whosTurn = isPlayerOne ? player1.value : player2.value
    messageBox.innerHTML = `${decorator(whosTurn)}, is you're up` 
}
function showWinner() {
  const whoWon = isPlayerOne ? player1.value : player2.value;
  messageBox.innerHTML = `${decorator(whoWon)}, Congratulations you won!`;

}

const winList = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function checkWinner() {
  if (!isGameOver) {
    for (let pattern of winList) {
      const [block1, block2, block3] = [
        boxes[pattern[0]],
        boxes[pattern[1]],
        boxes[pattern[2]],
      ];
      const val1 = block1.innerHTML;
      const val2 = block2.innerHTML;
      const val3 = block3.innerHTML;
      if (
        val1 !== "" &&
        val2 !== "" &&
        val3 !== "" &&
        val1 === val2 &&
        val2 === val3
      ) {
        block1.classList.add("winner");
        block2.classList.add("winner");
        block3.classList.add("winner");
        showWinner();
        isGameOver=true;
      }
    }
    showTurn()
  }
  if(isGameOver){
    showWinner()
    boxes.forEach((ele)=> {
        ele.disabled = true;
        restart.hidden = false;
    })
  }
}

restart.addEventListener("click", ()=> {
    restart.hidden = true;
    boxes.forEach((ele) => {
        ele.disabled = false;
        ele.innerHTML = "";
        ele.classList.remove("winner")
        isGameOver = false;
        isPlayerOne = true;
        showTurn()
    })
})
function handleUserClick(e) {
  const ele = e.target;
  if (ele.matches(".block")) {
    if (isPlayerOne) {
      ele.innerHTML = "&cross;";
      ele.disabled = true;
      isPlayerOne = !isPlayerOne;
      checkWinner();
    } else {
      ele.innerHTML = "o";
      ele.disabled = true;
      isPlayerOne = !isPlayerOne;
      checkWinner();
    }
  }
}
board.addEventListener("click", handleUserClick);
