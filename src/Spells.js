let spellProjectiles = [];

function playerX() {
    return dummy.x + (playerImg.width * 0.65) / 2;
}

function playerY() {
    return dummy.y + (playerImg.height * 0.65) / 2;
}

function spellProjectile() {
    if (screen !== "dungeon") {
        return;
    }
    // spend mana
     if (!spendMana(15)) {
        return;
     }

    let projectileSpeed = 10;
    let playerPosX = playerX();
    let playerPosY = playerY();

    // color should be based off mage class
    let mageClass = player.mage;
    let spellColor;
    if (mageClass === "Ice") {
        spellColor = "#83F0FF";
    } else if (mageClass === "Fire") {
        spellColor = "#DE0000";
    } else {
        spellColor = "#800080";
    }

    let dir = createVector(mouseX - playerPosX, mouseY - playerPosY);
    if (dir.mag() === 0) {
        dir = createVector(1, 0);   
    }
    dir.setMag(projectileSpeed);
    // projectiles to resemble magic
    spellProjectiles.push({
        x: playerPosX,
        y: playerPosY,
        vx: dir.x,
        vy: dir.y,
        color: spellColor,
        damage: 6
    })
}

function updateSpellProjectile() {
    for (let i = spellProjectiles.length - 1; i >= 0; i--) {
        let p = spellProjectiles[i];

        p.x += p.vx;
        p.y += p.vy;

        push();
        noStroke();
        fill(p.color);
        circle(p.x, p.y, 15);
        pop();

        let hitEnemy = false;

        for (let j = activeEnemies.length - 1; j >= 0; j--) {
            let enemy = activeEnemies[j];

            if (dist(p.x, p.y, enemy.x, enemy.y) < 25) {
                enemy.hp -= p.damage;
                hitEnemy = true;
                break;
            }
        }

        for (let k = activeBosses.length - 1; k >= 0; k--) {
            let boss = activeBosses[k];
            
            if (dist(p.x, p.y, boss.x, boss.y) < 60) {
                boss.hp -= p.damage;
                hitEnemy = true;
                break;
            }
        }

        if (hitEnemy|| p.x < 75 || p.x > 525 || p.y < 90 || p.y > 350) {
            spellProjectiles.splice(i, 1);
        }
    }
}