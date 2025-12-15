const buttons = document.querySelectorAll("button")

// Use the HTML audio element to play sound
function handleClick() {

    // Save the Inner Html of the button that is clicked
    const buttonInnerHTML = this.innerHTML;

    // Use switch statement to assign a sound based on the innerHTML of the button
    switch (buttonInnerHTML) {
        case "w":
            var tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
            break;
        case "a":
            var tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
            break;
        case "s":
            var tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
            break;
        case "d":
            var tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
            break;
        case "j":
            var snare = new Audio("sounds/snare.mp3");
            snare.play();
            break;

        case "k":
            var crash = new Audio("sounds/crash.mp3");
            crash.play();
            break;

        case "l":
            var kick = new Audio("kick-bass.mp3");
            kick.play();
            break;

        default:

    }
}

// Loop through the buttons to apply the event listener
buttons.forEach(elements => {
    elements.addEventListener("click", handleClick);
})


// var audio = new Audio('sounds/tom-1.mp3')
// audio.play();