const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

let noSize = 18; // starting font size for No button

// When they click YES, the No button grows
yesBtn.addEventListener('click', () => {
  noSize += 5;
  noBtn.style.fontSize = noSize + "px";
});

// When they click NO, show alert message
noBtn.addEventListener('click', () => {
  alert("I knew you'd say no! 😹");
});