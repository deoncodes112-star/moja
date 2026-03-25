 // Set countdown (example: 2 hours from now)
function startTimer(duration, elementId) {
  let timer = duration, hours, minutes, seconds;

  setInterval(function () {
    hours = Math.floor(timer / 3600);
    minutes = Math.floor((timer % 3600) / 60);
    seconds = timer % 60;

    document.getElementById(elementId).innerHTML =
      "Ends in: " +
      hours + "h " +
      minutes + "m " +
      seconds + "s";

    if (--timer < 0) {
      timer = 0;
    }
  }, 1000);
}

// Start timer (2 hours = 7200 seconds)
startTimer(7200, "timer1");

let buttons = document.querySelectorAll(".order-btn");

buttons.forEach(button => {
  button.addEventListener("click", function () {
    
    // Get the deal name
    let dealName = this.parentElement.querySelector(".deal-name").innerText;

    // Create WhatsApp message
    let message = encodeURIComponent("Hi, I want " + dealName);

    // Redirect to WhatsApp
    let phone = "27721234567";
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");

  });
});