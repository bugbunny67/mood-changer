// MOOD COLOUR CHANGER - starter file
// Fill in every TODO to make the app work!

// 1. Get the parts of the page we want to change
const emoji = document.getElementById("emoji");
const message = document.getElementById("message");

// 2. One function that changes everything for a mood
function setMood(color, face, words) {
  // TODO 1: change the background colour of the page
   document.body.style.backgroundColor = color;

  // TODO 2: change the emoji
  emoji.textContent = face;

  // TODO 3: change the message
    message.textContent = words;
}

// 3. Connect each button to its mood
document.getElementById("happy").onclick = function () {
  setMood("#ffe066", "😄", "You are happy! Keep smiling!");
};

// TODO 4: do the same for the "calm" button
document.getElementById("calm").onclick = function () {
    setMood("#a8e6cf","😌", "You are calm. Take a deep breath.");
};
//   colour idea: "#a8e6cf"   emoji idea: "😌"
document.getElementById("excited").onclick = function () {
    setMood("#ff9ff3","🤩","You are excited!Let's goooo!");
};
document.getElementById("sad").onclick = function () {
  setMood("#a0c4ff","😢","It's okay to feel sad. Tommorow is a new day.");
};
document.getElementById("angry").onclick = function () {
  setMood("#ff8787","😠","You feel angry. Count to ten slowly.");
};























