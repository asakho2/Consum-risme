// makes the button slide down while fading out.
addEventListener("DOMContentLoaded", function() {
    let button = document.getElementById("learn-more");
    let image2 = document.getElementById("image2");
    let image3 = document.getElementById("image3");
    let image4 = document.getElementById("image4");
    let image5 = document.getElementById("image5");
    button.addEventListener("click", function() {
        button.style.animation = "slideDown 1s forwards, fadeOut 1s forwards";
            setTimeout(function() {
            button.style.display = "none";
        }, 1000);
        image2.classList.add("animate-I2");
        image3.classList.add("animate-I3");
        image4.classList.add("animate-I4");
        image5.classList.add("animate-I5");

    });
})

