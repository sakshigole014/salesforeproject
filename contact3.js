document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    let statusMessage = document.getElementById("statusMessage");

    if (name === "" || email === "" || subject === "" || message === "") {
        statusMessage.style.color = "red";
        statusMessage.innerText = "All fields are required!";
        return;
    }

    // Simulating form submission (replace with backend integration)
    statusMessage.style.color = "green";
    statusMessage.innerText = "Message sent successfully!";
    
    // Reset form
    document.getElementById("contactForm").reset();
});