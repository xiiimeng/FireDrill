// Feminist coding practice final project
// Chatbot: Fire Drill
// Ximeng Wang
//A chatbot built with the basic optional framework given by chatGPT. The code to use chatgpt will be marked below.


let width = 800;
let height = 500;
let centerX, centerY;
let optionsGraphics; // graphics container🙍‍🔥
let flameSize = 50;
let flameGrowing = true; // fire animation
let stepSize = 1; // fire growing speed
let thermometerHeight = 300;
let thermometerWidth = 20;
let mercuryHeight = 0;
let temperature = 25;
let playButton;
let gameStarted = false;
let gameEnded = false;
let currentQuestion = 0;
let totalScore = 5; // starting score

let questions = [
  {
    text: "Mom: Do you want to talk to me about you wanting to study abroad?",
    options: ["Yeahhhh", "Give me a moment", "Nope"],
  },
  {
    text: "Mom: Can I ask you something cuz I have some concerns?",
    options: ["Sure", "It's not important", "That's a waste of time"],
  },
  {
    text:
      "Mom: Can you take care of yourself? For example, Do you know how to cook/ clean your room?",
    options: ["I've learned", "I'll learn", "That doesn't matter"],
  },
  {
    text: "Mom: Can you prove to me that you can do it?",
    options: [
      "I'll do it once a week",
      "I'll do it once a month",
      "It's too annoying",
    ],
  },
  {
    text: "What about safety?",
    options: [
      "I'll arrive home early",
      "I'll go out with friends",
      "That doesn't matter",
    ],
  },
];

function setup() {
  createCanvas(width, height);
  centerX = width / 2;
  centerY = height / 2;

  playButton = createButton("Play");
  playButton.position(centerX - 30, centerY - 10);
  playButton.mousePressed(startGame);
  playButton.style("background-color", "#FFA629");
  playButton.style("color", "white");
  playButton.style("font-size", "30px");
  playButton.style("width", "80px");
  playButton.style("height", "80px");
  playButton.style("border", "none");
  playButton.style("border-radius", "50%");
  playButton.position(width / 2 - 40, height - 150);
}

function draw() {
  if (!gameEnded) {
    background("#FFF8F0"); // first background
    displayQuestion();
    optionsGraphics = createGraphics(width, height);
    optionsGraphics.textSize(250);
    optionsGraphics.textAlign(CENTER);
    optionsGraphics.text("🙍‍♀️", 400, 320);
    optionsGraphics.textSize(100);
    if (gameStarted) {
      background(255, 225, 225, 0);
      textSize(32);
      textAlign(CENTER, CENTER);
      fill("#FF4500");
      text("🧯", mouseX, mouseY);

      // thermometer
      textAlign(CENTER, CENTER);
      drawMercury(width / 2, height - 50, mercuryHeight);
      noStroke();
      fill(0);
      textSize(20);
      textAlign(CENTER, CENTER);
      let formattedTemperature = temperature.toFixed(1);
      text(formattedTemperature + "°C", 50, height - 30);
      temperature += random(-0.3, 0.3);
      temperature = constrain(temperature, 36, 40);
      mercuryHeight = map(temperature, 30, 40, 0, thermometerHeight);
    } else {
      // menu
      if (flameGrowing) {
        flameSize += stepSize;
        if (flameSize > 80) {
          flameGrowing = false;
        }
      } else {
        flameSize -= stepSize;
        if (flameSize < 50) {
          flameGrowing = true;
        }
      }
      textSize(flameSize);
      textAlign(CENTER, CENTER);
      text("🔥", 480, 205);
      text("🔥", 320, 280);
      text("🔥", 350, 130);
      textSize(200);
      textAlign(CENTER);
      text("🙅‍♀️", 400, centerY-30);
     // textSize(32);
      //text("Fire Drill", centerX + 20, centerY - 50);
    }
  } else {
    displayFinalResponse();
  }
}

function drawMercury(x, y, height) {
  fill("#FF4500");
  rectMode(CORNERS);
  rect(50, y, 50 + thermometerWidth, y - height, 10, 10, 10, 10);

  //🔥 animation
  if (flameGrowing) {
    flameSize += stepSize;
    if (flameSize > 80) {
      flameGrowing = false;
    }
  } else {
    flameSize -= stepSize;
    if (flameSize < 50) {
      flameGrowing = true;
    }
  }
  textSize(flameSize);
  textAlign(CENTER, CENTER);
  text("🔥", centerX - 30, 205);
  text("🔥", centerX + 30, 205);
}

function displayQuestion() { //Framework model given by ChatGPT
  if (gameStarted) {
    background("#FFF8F0"); // Clear previous question

    textSize(16);
    textAlign(CENTER);
    text(questions[currentQuestion].text, 400, 70); // question position

    let options = questions[currentQuestion].options;
    let rectHeight = 40;

    // Calculate score
    textSize(12);
    textAlign(LEFT);
    fill(0);
    text("Total Score: " + totalScore, 20, 30);

    // Initial Graphics🙍‍🔥
    image(optionsGraphics, 0, 0);

    //Options
    for (let i = 0; i < options.length; i++) {
      let optionX = centerX - 230 + i * 170; // spacing
      let optionY = height - 50; // Y
      let textWidthVal = textWidth(options[i]);
      let cornerRadius = 20;
      //options boxs
      rectMode(CENTER);
      fill("#FFA629");
      noStroke();
      rect(optionX + 50, optionY, 150, rectHeight, cornerRadius); // box
      textAlign(CENTER, CENTER); //options
      textSize(13);
      fill(255);
      text(options[i], optionX + 50, optionY);
    }
  }
}

function mousePressed() { //Framework model given by ChatGPT
  if (gameStarted && !gameEnded) {
    let options = questions[currentQuestion].options;
    let rectHeight = 40;

    for (let i = 0; i < options.length; i++) {
      let optionX = centerX - 230 + 50 + i * 170;
      let optionY = height - 50;
      let textWidthVal = textWidth(options[i]);
      if (
        mouseX > optionX - textWidthVal / 2 &&
        mouseX < optionX + textWidthVal / 2 &&
        mouseY > optionY - rectHeight / 2 &&
        mouseY < optionY + rectHeight / 2
      ) {
        totalScore += calculateScore(options[i]); //calculate
        currentQuestion++;

        if (currentQuestion < questions.length) {
          displayQuestion();
        } else {
          displayFinalResponse();
        }
      }
    }
  }
}

//calculate score
function calculateScore(response) {
  if (
    response === "Yeahhhh" ||
    response === "Sure" ||
    response === "I'll do it once a week" ||
    response === "I've learned" ||
    response === "I'll arrive home early"
  ) {
    return 1;
  } else if (response === "I'll learn") {
    return 0;
  } else if (
    response === "It's too annoying" ||
    response === "That's a waste of time" ||
    response === "That doesn't matter" ||
    response === "It's too annoying" ||
    response === "Nope"
  ) {
    return -1;
  }
  return 0;
}

function displayFinalResponse() { //Framework model given by ChatGPT
  gameEnded = true;
  background("#FFF8F0");
  textAlign(CENTER);
  textSize(12);
  text("I believe you can do it!", width / 2, height / 2 + 70);
  text(
    "Make a plan first. Then achieve it step by step. Go for it！",
    width / 2,
    height / 2 + 90
  );
  let totalScoreText = "Your total score is: " + totalScore;
  text(totalScoreText, width / 2, height / 2 + 210);
  textSize(200);
  text("🙆‍♀️", centerX, centerY - 80);
}

function startGame() {
  playButton.hide();
  gameStarted = true;
  currentQuestion = 0;
  totalScore = 5;
  displayQuestion();
}
