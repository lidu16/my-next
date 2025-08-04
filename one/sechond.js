const body= document.getElementsByTagName("body")[0];
function setcolor(name)
{
    body.style.backgroundColor= name;
}
function setColorRandom() {
    // List of possible colors
    const colors = ["red", "green", "blue", "yellow", "purple", "orange", "pink", "cyan"];

    // Pick a random index from the colors array
    const randomIndex = Math.floor(Math.random() * colors.length);

    // Get the color at the random index
    const randomColor = colors[randomIndex];

    // Set the body's background to that color
    body.style.backgroundColor = randomColor;
}