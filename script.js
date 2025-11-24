// 1. Wait for the entire HTML document to be loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // 2. Get the HTML elements we need by their IDs
    const heading = document.getElementById('main-heading');
    const button = document.getElementById('changeTextButton');

    // 3. Define the function to be executed when the button is clicked
    function changeText() {
        heading.textContent = 'You clicked the button! Interactivity achieved!';
        heading.style.color = '#dc3545'; // Change text color to red
        button.textContent = 'Text Changed!';
    }

    // 4. Attach the function to the button's 'click' event
    button.addEventListener('click', changeText);
});