document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent the form from actually submitting
    document.getElementById("msg").textContent = "Thanks! Your message has been sent.";
});
