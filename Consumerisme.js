// makes the button slide down while fading out.
addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("learn-more");
    button.addEventListener("click", function() {
        button.style.animation = "slideDown 1s forwards, fadeOut 1s forwards";
        setTimeout(function() {
            button.style.display = "none";
        }, 1000);
    });
})
