let continueBtn, quitBtn;

function drawDeath() {
    background(deathImg);

    push();
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(40);
    text("YOU DIED", width / 2, 70);
    pop();
}

function createDeathButton(text, x, y, hex) {
    let b = createButton(text);
    b.position(x, y);
    b.style('width', '120px');
    b.style('height', '40px');
    b.style('background-color', hex);
    b.style('color', '#ffffff');
    return b;
}

function setupDeath() {
    // continue button 
    continueBtn = createDeathButton("CONTINUE", 95, 185, "#420101");
    continueBtn.mousePressed(() => {
        player.hp = player.maxHp;
        player.mana = player.maxMana;
        loseCoinsWhenKilled();
        chestPos = null;
        currentDoor = null;
        activeBosses = [];
        roomNumber = 0;
        bossActive = false;
        activeEnemies = [];
        resetPotions();
        goTo("overworld");
    })
    // quit button
    quitBtn = createDeathButton("QUIT", 385, 185, "#bfbfbf");
    quitBtn.mousePressed(() => {
        player.hp = player.maxHp;
        player.mana = player.maxMana;
        coins = 100;
        chestPos = null;
        currentDoor = null;
        activeBosses = [];
        roomNumber = 0;
        bossActive = false;
        activeEnemies = [];
        resetInventory();
        goTo("start");
    })

    hideDeath();
}

function showDeath() {
    continueBtn.show();
    quitBtn.show();
}

function hideDeath() {
    continueBtn.hide();
    quitBtn.hide();
}