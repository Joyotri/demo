const incbtn = document.querySelector('.increase')
const decbtn = document.querySelector('.decrease')
const resetbtn = document.querySelector('.reset')
const countDisplay = document.querySelector('#count');

 let count = 0;
  
    function updateColor() {
      if (count > 0) {
        countDisplay.style.color = "green";
      } else if (count < 0) {
        countDisplay.style.color = "red";
      } else {
        countDisplay.style.color = "black";
      }
    }

    function inc() {
      countDisplay.textContent = count;
      count++;
      updateColor();
    }

    function dec() {
      countDisplay.textContent = count;
      count--;
      updateColor();
    }

    function res() {
      countDisplay.textContent = count;
       count = 0;
      updateColor();
    }





