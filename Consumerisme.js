//plays keyframe fadeIn and slideUp on button onload
window.onload = function() {
    var button = document.getElementById("learn-more");
    button.style.animation = "fadeIn 2s forwards";
    button.style.animation += ", slideUp 1s forwards";
}
