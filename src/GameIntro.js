function startVideo() {
    gameIntroVid.play();
    gameIntroVid.onended(videoFinished);
}

function drawInstructions() {
    image(gameIntroVid, 0, 0, width, height);
}

function videoFinished() {
    goTo("overworld");
}