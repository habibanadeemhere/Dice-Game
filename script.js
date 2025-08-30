var player1 = prompt("Enter Player 1 name:");
var player2 = prompt("Enter Player 2 name:");

document.getElementById("player1Name").innerHTML = player1 || "Player 1";
document.getElementById("player2Name").innerHTML = player2 || "Player 2";

var score1 = 0;
var score2 = 0;

var faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

function roll() {
  var num1 = Math.floor(Math.random() * 6);
  var num2 = Math.floor(Math.random() * 6);

  document.getElementById("dice1").innerHTML = faces[num1];
  document.getElementById("dice2").innerHTML = faces[num2];

  var result = "";
  if (num1 > num2) {
    result = (player1 || "Player 1") + " wins!";
    score1++;
  } else if (num2 > num1) {
    result = (player2 || "Player 2") + " wins!";
    score2++;
  } else {
    result = "It's a draw!";
  }

  document.getElementById("result").innerHTML = result;
  document.getElementById("score1").innerHTML = "Score: " + score1;
  document.getElementById("score2").innerHTML = "Score: " + score2;
}
