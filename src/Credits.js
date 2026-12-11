let returnBtn;

function setupCredits() {
    returnBtn = makeCreditBtn("RETURN", 235, 330);
    returnBtn.mousePressed(() => goTo("start"));
    hideCredits();
}

function drawCredits() {
    push();
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Credits", 295, 50);
    textSize(24);
    text("Artwork: Emily Cao", 300, 135);
    text("Coding: Ashley Cordova-Quiroga", 300, 180);
    text("Rithanya Saravanan", 318, 210);
    text("Evan Khanna", 285, 240);
    pop();
}

function makeCreditBtn(label, x, y) {
    let b = createButton(label);
    b.position(x, y);
    b.style('width', '120px');
    b.style('height', '40px');
    b.style("background-color", "#bfbfbf");
    return b;
}

function showCredits() {
    startMode = "credits";
    if (returnBtn) returnBtn.show();
}

function hideCredits() {
    if (returnBtn) returnBtn.hide();
}