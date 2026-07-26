// The maximum number of characters allowed
var maxChars = 200;

// Get the elements we need
var messageBox = document.getElementById("messageBox");
var counter = document.getElementById("counter");
var warning = document.getElementById("warning");

// This function runs every time the user types (input event)
function updateCounter() {

  // if the text is longer than allowed, cut it down to the max
  // (this is a backup in case maxlength doesn't catch it)
  if (messageBox.value.length > maxChars) {
    messageBox.value = messageBox.value.substring(0, maxChars);
  }

  var typedChars = messageBox.value.length;
  var remainingChars = maxChars - typedChars;

  // update the counter text
  counter.innerHTML = typedChars + "/" + maxChars + " characters";

  // show warning if the limit has been reached
  if (typedChars >= maxChars) {
    warning.classList.remove("hidden");
  } else {
    warning.classList.add("hidden");
  }
}

// listen for the input event to update in real time
messageBox.addEventListener("input", updateCounter);