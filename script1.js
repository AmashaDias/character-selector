// Get the character selector and image element
const selector = document.getElementById('characterSelector');
const image = document.getElementById('characterImage');

// Function to update the image based on the selected character
function updateImage() {
    const selectedCharacter = selector.value;
    image.src = `images/${selectedCharacter}.jpg`;  // Update the image source to the selected character
}

// Add event listener to update the image when the dropdown selection changes
selector.addEventListener('change', updateImage);