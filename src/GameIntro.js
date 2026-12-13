let introContinueBtn;

function startVideo() {
    gameIntroVid.play();
    gameIntroVid.onended(videoFinished);
}

function drawInstructions() {
    image(gameIntroVid, 0, 0, width, height);
}

function videoFinished() {
    introContinueBtn = createContinueButton("CONTINUE", width / 2 - 80, height * 0.55 + 120, "#420101");
    introContinueBtn.mousePressed(() => {
        introContinueBtn.remove();
        goTo("overworld");
    });
}

function createContinueButton(text, x, y, hex) {
    let b = createButton(text);
    b.position(x, y);
    b.style('width', '120px');
    b.style('height', '40px');
    b.style('background-color', hex);
    b.style('color', '#ffffff');
    return b;
}