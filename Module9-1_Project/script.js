// Display an alert message when the page loads
window.onload = function() {
    alert("Welcome to my website!");
};

// Function to change text when button is clicked
function changeText() {
    document.getElementById("text").innerText = "You clicked the button!";
}

// Function to validate form before submission
function validateForm() {
    // Variables are already used efficiently (name and email are only retrieved once)
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Name and email fields cannot be empty!");
        // console.log("Validation failed: Missing name or email."); // Removed console.log
        return false; // Prevent form submission
    }

    // Removed: alert("Form submitted successfully!"); 
    // This alert is typically unnecessary and interrupts the user experience.
    // The form submission itself (page refresh/navigation) confirms success.
    return true; // Allow form submission
}