const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

function updateDisplay(){
    countDisplay.textContent = count;

    if (count > 0) {
    countDisplay.style.color = "green";
  } else if (count < 0) {
    countDisplay.style.color = "red";
  } else {
    countDisplay.style.color = "grey";
  }
}

increaseBtn.addEventListener("click", ()=> {
    if(count < 10){
        count++;
        updateDisplay();
    }
});

decreaseBtn.addEventListener("click", () => {
  if (count > -10) {
    count--;
    updateDisplay();
  }
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

updateDisplay();