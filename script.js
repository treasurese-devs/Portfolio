// script.js

// Function to handle form submission
function handleFormSubmission(event) {
    event.preventDefault(); // Prevent the default form submission behavior
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log('Form Data:', data);
    // Add additional form handling logic here
}

// Event listener for form
const form = document.getElementById('myForm'); // Replace with your form ID
if (form) {
    form.addEventListener('submit', handleFormSubmission);
}

// Interactive features
function addInteractiveFeature() {
    const button = document.getElementById('myButton'); // Replace with your button ID
    if (button) {
        button.addEventListener('click', () => {
            alert('Button clicked!');
        });
    }
}

addInteractiveFeature();