let coins = 100;
const DEATH_PEN = 0.3;
const COIN_SCREENS = ["overworld", "dungeon"];
const COIN_SHOPS = ["potionshop", "weaponshop"];

// when user collects coins 
function addCoins(n) {
    coins += n;
}

// when user spends coins (needs to check if true/false)
function spendCoins(n) {
    if (coins < n) {
        return false;
    }
    coins -= n;
    return true;
}

// when users lose coins when they die
function loseCoinsWhenKilled() {
    coins = Math.floor(coins * (1 - DEATH_PEN));
}

// draw the corner tracker that shows the users the amount of 
// coins they have
function drawCoins() {
    push();
    translate(6, 20);
    scale(0.85);
    image(coinIcon, 0, 5);
    pop();

    push();
    noStroke();
    fill(255, 215, 0);
    textSize(14);
    textAlign(LEFT, TOP);
    text("" + coins, 60, 84);
    pop();
}

function drawCoinsShops() {
    push();
    imageMode(CORNER);
    image(coinIcon, 50, 0);
    pop();

    push();
    noStroke();
    fill(255, 215, 0);
    textSize(17);
    textAlign(LEFT, CENTER);
    text("" + coins, 115, 78);
    pop();
}