document.addEventListener("DOMContentLoaded", function () {
    const startlearn = document.getElementById("learn-more");
    const hintText = document.getElementById("text-hint");
    const topImage = document.getElementById("image5");
    
    // each image is linked to the paragraph it toggles
    const pairs = [
        { img: document.getElementById("image5"), cls: "animate-I5", sizeUp: "SizeUpI5", p: document.getElementById("paragraph1") },
        { img: document.getElementById("image4"), cls: "animate-I4", sizeUp: "SizeUpI4", p: document.getElementById("paragraph2") },
        { img: document.getElementById("image3"), cls: "animate-I3", sizeUp: "SizeUpI3", p: document.getElementById("paragraph3") },
        { img: document.getElementById("image2"), cls: "animate-I2", sizeUp: "SizeUpI2", p: document.getElementById("paragraph4") }
    ];

    let started = false;
    let activePair = null;
    let hintLoopEnabled = false;
    let hintTimer = null;

    function showHint() {
        if (!hintLoopEnabled) return;

        hintText.classList.remove("hint-hidden");
        topImage.classList.add("hint-pulse");
        hintText.classList.add("hint-visible");
        hintTimer = setTimeout(hideHint, 3000);
    }

    function hideHint() {
        if (!hintLoopEnabled) return;

        topImage.classList.remove("hint-pulse");
        hintText.classList.remove("hint-visible");
        hintText.classList.add("hint-hidden");
        hintTimer = setTimeout(showHint, 11000);
    }

    function disableHintLoop() {
        hintLoopEnabled = false;
        if (hintTimer !== null) {
            clearTimeout(hintTimer);
            hintTimer = null;
        }

        topImage.classList.remove("hint-pulse");
        hintText.classList.remove("hint-visible");
        hintText.classList.add("hint-hidden");
    }

    function animateParagraph(paragraph, animationName, onComplete) {
        paragraph.style.animation = "none";
        void paragraph.offsetWidth;
        paragraph.style.animation = animationName + " 1s forwards";
        paragraph.onanimationend = function (event) {
            if (event.animationName !== animationName) return;
            paragraph.onanimationend = null;
            if (onComplete) onComplete();
        };
    }

    function animateImage(pair, direction) {
        pair.img.style.animation = "none";
        void pair.img.offsetWidth;
        pair.img.style.animation = pair.sizeUp + " 1s " + direction + " forwards";
    }

    // button: slides down + fades out, then the images move to the left
    startlearn.addEventListener("click", function () {
        if (started) return;
        started = true;

        startlearn.style.animation = "slideDown 1s forwards, fadeOut 1s forwards";
        setTimeout(function () {
            startlearn.style.display = "none";
        }, 1000);

        hintLoopEnabled = true;
        hintTimer = setTimeout(showHint, 5000);

        pairs.forEach(function (pair) {
            pair.img.classList.add(pair.cls);
        });
    });

    topImage.addEventListener("click", disableHintLoop);

    // an image becomes clickable only once ITS move animation has finished
    pairs.forEach(function (pair) {
        pair.img.addEventListener("animationend", function (e) {
            if (e.animationName.indexOf("slideCenter") === 0) {
                pair.img.classList.add("clickable");
            }
        });

        // toggle: click shows the text, click again hides it (others get hidden)
        pair.img.addEventListener("click", function () {
            if (!pair.img.classList.contains("clickable")) return;

            const isVisible = activePair === pair;
            const previousPair = activePair;
            activePair = isVisible ? null : pair;

            if (previousPair) {
                animateImage(previousPair, "reverse");
            }
            if (!isVisible) {
                animateImage(pair, "normal");
            }

            pairs.forEach(function (other) {
                if (other === pair && !isVisible) return;
                if (other.p.style.display !== "block") return;

                animateParagraph(other.p, "fadeOut", function () {
                    other.p.style.display = "none";
                });
            });

            if (!isVisible) {
                pair.p.style.display = "block";
                animateParagraph(pair.p, "fadeIn");
            }
        });
    });
});
