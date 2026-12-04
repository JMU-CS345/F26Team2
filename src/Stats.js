let playerStats = {
    hp: 100,
    maxHp: 100,
    mana: 50, 
    maxMana:50
};

function takeDamage(amount) {
    if (amount <= 0) {
        return;
    }
    playerStats.hp = Math.max(0, playerStats.hp - amount);

    if (playerStats.hp <= 0) {
        onPlayerDeath();
    }
}

function spendMana(amount) {
    if (amount <= 0) {
        return;
    }
    if (playerStats.mana >= amount) {
        playerStats.mana -= amount;
        return true;
    }
    return false;
}

function restoreMana(amount) {
    if (amount <= 0) {
        return;
    }
    playerStats.mana = Math.min(playerStats.maxMana, playerStats.mana + amount);
}

function heal(amount) {
    if (amount <= 0) {
        return;
    }
    playerStats.hp = Math.min(playerStats.maxHp, playerStats.hp + amount);
}

function onPlayerDeath() {
    playerStats.hp = playerStats.maxHp;
    playerStats.mana = playerStats.maxMana;
    goTo("death");
}

function drawStatsHUD() {
    push();
    noStroke();

    // HP
    let hpX = 1;
    let hpY = 10;

    let hpInnerX = hpX + 45;
    let hpInnerY = hpY + 8;
    let hpMaxFillW = 87;
    let hpFillH = 14;

    let totalHpTicks = 10;
    let activeHpTicks = ceil((playerStats.hp / playerStats.maxHp) * totalHpTicks);
    let currentHpW = (activeHpTicks / totalHpTicks) * hpMaxFillW;

    fill("#d92626");
    rect(hpInnerX, hpInnerY, currentHpW, hpFillH);
    image(healthBarImg, hpX, hpY);

    // MANA
    let mpX = 5;
    let mpY = 16;

    let mpInnerX = mpX + 40;
    let mpInnerY = mpY + 38;
    let mpMaxFillW = 81;
    let mpFillH = 12;

    let totalMpTicks = 5;
    let activeMpTicks = ceil((playerStats.mana / playerStats.maxMana) * totalMpTicks);
    let currentMpW = (activeMpTicks / totalMpTicks) * mpMaxFillW;

    fill("#f5b82e");
    rect(mpInnerX, mpInnerY, currentMpW, mpFillH);
    scale(0.9);
    image(manaBarImg, mpX, mpY);

    pop();
}