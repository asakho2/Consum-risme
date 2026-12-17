// makes the button slide down while fading out.
addEventListener("DOMContentLoaded", function() {
    let startlearn = document.getElementById("learn-more");
    let image2 = document.getElementsByClassName("image2")[0];
    let image3 = document.getElementsByClassName("image3")[0];
    let image4 = document.getElementsByClassName("image4")[0];
    let image5 = document.getElementsByClassName("image5")[0];
    startlearn.addEventListener("click", function() {
        startlearn.style.animation = "slideDown 1s forwards, fadeOut 1s forwards";
            setTimeout(function() {
            startlearn.style.display = "none";
        }, 1000);
        image2.classList.add("animate-I2");
        image3.classList.add("animate-I3");
        image4.classList.add("animate-I4");
        image5.classList.add("animate-I5");

    });
})

let showpP1 = document.getElementById("I5paragraph1");
showpP1.addEventListener("click", function() {
    showpP1.style.display = "block";
    showpP2.style.display = "none";
    showpP3.style.display = "none";
    showpP4.style.display = "none";
});

let showpP2 = document.getElementById("I4paragraph2");
showpP2.addEventListener("click", function() {
    showpP1.style.display = "none";
    showpP2.style.display = "block";
    showpP3.style.display = "none";
    showpP4.style.display = "none";
});

let showpP3 = document.getElementById("I3paragraph3");
showpP3.addEventListener("click", function() {
    showpP1.style.display = "none";
    showpP2.style.display = "none";
    showpP3.style.display = "block";
    showpP4.style.display = "none";
});


let showpP4 = document.getElementById("I2paragraph4");
showpP4.addEventListener("click", function() {
    showpP1.style.display = "none";
    showpP2.style.display = "none";
    showpP3.style.display = "none";    
    showpP4.style.display = "block";
});
