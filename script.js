const checkgrade = () => {
  if (grad.value < 0) {
    display.innerHTML = "invalid grade 😒 (grade should be from 0.0 to 5.0)"
  }
  else if (grad.value > 0 && grad.value <= 1.49) {
    display.innerHTML = "Fail 😂🤣"
  } else if (grad.value >= 1.50 && grad.value <= 2.49) {
    display.innerHTML = "Third class 😎"
  } else if (grad.value >= 2.5 && grad.value <= 3.49) {
    display.innerHTML = "second class lower 👏"
  } else if (grad.value >= 3.5 && grad.value <= 4.49) {
    display.innerHTML = "second class Upper 🎉"
  } else if (grad.value >= 4.5 && grad.value <= 5.0) {
    display.innerHTML = "First class ✨"
  } else if ( grad.value > 5.0) {
    display.innerHTML = "invalid grade 😒 (grade should be from 0.0 to 5.0)"
  } else if (grad.value == "") {
    display.innerHTML = "Enter grade 😡 (grade should be from 0.0 to 5.0)"
  }

}