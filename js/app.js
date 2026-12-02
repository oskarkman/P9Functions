// P9functions

// Program Sequence
moveForward();
moveForward();
moveForward();

turnAround();

moveForward();
moveForward();
moveForward();

turnLeft();

moveForward();
moveForward();
moveForward();

turnLeft();

moveForward();

turnAround();

moveForward();


//Functions
function moveForward() {
  console.log ("Move Forward")
}

function turnRight () {
  console.log ("Turn Right")
}

function turnAround() {
  turnRight();
  turnRight();
}

function turnLeft() {
  turnRight();
  turnRight();
  turnRight();
}
