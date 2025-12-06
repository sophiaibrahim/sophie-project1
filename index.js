document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop actual form submission

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    document.getElementById("responseMsg").textContent = "Thank you, your message has been sent!";
  
  // Optional: Clear the form
  document.getElementById("contactForm").requestFullscreen()
  } else {
   document.getElementById("responsiveMsg").textContent = "Please fill in all fields.";
  }
});
