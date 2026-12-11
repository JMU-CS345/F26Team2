let bossProjectiles = [];
let activeBosses = [];
let lastEnemySpawn = 0;
let bossActive = false;

function spawnBossRoom() {
    bossActive = true;
    bossProjectiles = [];
    lastEnemySpawn = millis();   // first slime comes 20s after the boss appears

    spawnBoss(width / 2, height / 2);
}

function spawnBoss(x, y) {
    let stats = {hp: 50, damage: 10};

    activeBosses.push({
        type: "boss",
        x: x,
        y: y,
        hp: stats.hp,
        damage: stats.damage,
        lastAttack: 0
    });
}

function updateAllBosses() {
    for (let i = activeBosses.length - 1; i >= 0; i--) {
        updateBoss(activeBosses[i], i);
    }
    updateBossProjectiles();
}

function updateBoss(enemy, index) {
    push();
    imageMode(CENTER);
    image(bossImage, enemy.x, enemy.y, 150, 150);
    pop();

    collisionBoss(enemy);
    aggroBoss(enemy);
    if (millis() - lastEnemySpawn >= 20000) {
        spawnEnemy("slime", enemy.x, enemy.y);
        lastEnemySpawn = millis();
    }

    if (enemy.hp <= 0) {
        killedBoss(index);
    }
}

function collisionBoss(enemy) {
    // user cant walkthrough the boss (same as the bat: pushed out, no contact damage)
    let minDist = 64;
    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);

    if (d < minDist && d > 0) {
        let angle = atan2(enemy.y - dummy.y, enemy.x - dummy.x);
        let overlap = minDist - d;

        enemy.x += cos(angle) * overlap;
        enemy.y += sin(angle) * overlap;

        enemy.x = constrain(enemy.x, 95, 505);
        enemy.y = constrain(enemy.y, 110, 330);
    }

    for (let other of activeBosses) {
        if (other !== enemy) {
            let ed = dist(enemy.x, enemy.y, other.x, other.y);
            if (ed < 28 && ed > 0) {
                let pushAngle = atan2(enemy.y - other.y, enemy.x - other.x);
                enemy.x += cos(pushAngle) * 1.5;
                enemy.y += sin(pushAngle) * 1.5;
            }
        }
    }
}

function aggroBoss(enemy) {
    let radius = 180;
    let speed = 1.6;

    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);
    if (d < radius) {
        moveBossTowardPlayer(enemy, speed);
        shootBossProjectile(enemy, "#26162b", 3.5);
    }
}

function shootBossProjectile(enemy, hex, speed) {
    if (millis() - enemy.lastAttack > 3000) {
        let targetX = dummy.x + 16;
        let targetY = dummy.y + 22;

        let angle = atan2(targetY - enemy.y, targetX - enemy.x);
        bossProjectiles.push({
            x: enemy.x,
            y: enemy.y,
            vx: cos(angle) * speed,
            vy: sin(angle) * speed,
            color: hex,
            damage: enemy.damage
        });
        enemy.lastAttack = millis();
    }
}

function updateBossProjectiles() {
    let targetX = dummy.x + 16;
    let targetY = dummy.y + 22;

    for (let i = bossProjectiles.length - 1; i >= 0; i--) {
        let p = bossProjectiles[i];
        p.x += p.vx;
        p.y += p.vy;

        push();
        noStroke();
        fill(p.color);
        circle(p.x, p.y, 12);
        pop();

        if (dist(p.x, p.y, targetX, targetY) < 18) {
            takeDamage(p.damage);
            bossProjectiles.splice(i, 1);
            continue;
        }

        if (p.x < 75 || p.x > 525 || p.y < 90 || p.y > 350) {
            bossProjectiles.splice(i, 1);
        }
    }
}

function killedBoss(index) {
    // remove enemy from screen
    let deadEnemy = activeBosses[index];

    addCoins(20);

    activeBosses.splice(index, 1);

    bossActive = false;
    roomNumber = 0;
    activeEnemies.length = 0;
    bossProjectiles.length = 0;
    chestPos = null;
    chestClaimed = false;
    currentDoor = null;

    dummy.x = 260;
    dummy.y = 120;

    goTo("overworld");
}

function moveBossTowardPlayer(enemy, speed) {
    let angle = atan2(dummy.y - enemy.y, dummy.x - enemy.x);
    enemy.x += cos(angle) * speed;
    enemy.y += sin(angle) * speed;
}
