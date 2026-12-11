let enemyProjectiles = [];
let lastSpawned = "";

function spawnDungeonRoom() {
    activeEnemies = [];
    enemyProjectiles = [];
    
    let type = ["bat", "eye", "baby_slime", "slime"];
    let availableTypes = type.filter(t => t !== lastSpawned);
    let chosen = availableTypes[Math.floor(Math.random() * availableTypes.length)];
    lastSpawned = chosen;

    let offset = [-60, 0, 60];

    for (let i = 0; i < 3; i++) {
        let spawnX = (width / 2) + offset[i];
        let spawnY = height / 2;
        spawnEnemy(chosen, spawnX, spawnY);
    }
}

function spawnEnemy(type, x, y) {
    let stats = {
        slime : {hp: 20, damage: 5}, 
        bat : {hp: 10, damage: 2}, 
        eye : {hp: 15, damage: 2.5},
        baby_slime : {hp: 10, damage: 3}
    };

    activeEnemies.push({
        type : type,
        x : x,  
        y : y, 
        hp: stats[type].hp,
        damage: stats[type].damage,
        lastAttack: 0,
        hopTimer: Math.floor(Math.random() * 60)
    });
}

function updateAll() {
    for (let i = activeEnemies.length - 1; i >= 0; i--) {
        updateEnemy(activeEnemies[i], i);
    }
    updateProjectiles();
}

function updateEnemy(enemy, index) {
    let hopY = 0;
    if (enemy.type === "slime" || enemy.type === "baby_slime") {
        enemy.hopTimer = (enemy.hopTimer + 1) % 60;

        if (enemy.hopTimer < 30) {
            hopY = -sin((enemy.hopTimer / 30) * PI) * 18;
        }
    }

    collisionEnemy(enemy);

    if (enemy.type === "slime") {
        aggroSlime(enemy);
    } else if (enemy.type === "bat") {
        aggroBat(enemy);
    } else if (enemy.type === "eye") {
        aggroEye(enemy);
    } else {
        aggroBabySlime(enemy);
    }

    enemy.x = constrain(enemy.x, 95, 505);
    enemy.y = constrain(enemy.y, 110, 330);

    push();
    imageMode(CENTER);
    image(enemyImage[enemy.type], enemy.x, enemy.y + hopY, 40, 40);
    pop();

    if (enemy.hp <= 0) {
        killed(index);
    }
}

function collisionEnemy(enemy) {
    let px = dummy.x + (playerImg.width * 0.65) / 2;
    let py = dummy.y + (playerImg.height * 0.65) / 2;
    // user cant walkthrough enemies...
    let minDist = 32;
    let d = dist(enemy.x, enemy.y, px, py);

    if (d < minDist && d > 0) {
        let angle = atan2(enemy.y - py, enemy.x - px);
        let overlap = minDist - d;

        enemy.x += cos(angle) * overlap;
        enemy.y += sin(angle) * overlap;

        enemy.x = constrain(enemy.x, 95, 505);
        enemy.y = constrain(enemy.y, 110, 330);

         if ((enemy.type === "slime" || enemy.type === "baby_slime") && millis() - enemy.lastAttack > 1000) {
            takeDamage(enemy.damage);
            enemy.lastAttack = millis();
        }
    }

    for (let other of activeEnemies) {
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

function aggroSlime(enemy) {
    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);
    if (d < 200) {
        moveTowardPlayer(enemy, 1);
    }
}

function aggroBabySlime(enemy) {
    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);
    if (d < 180) {
        moveTowardPlayer(enemy, 0.8);
    }
}

function aggroBat(enemy) {
    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);
    if (d < 180) {
        moveTowardPlayer(enemy, 1.6);
        shootProjectile(enemy, "#26162b", 3.5);
    }
}

function aggroEye(enemy) {
    let d = dist(enemy.x, enemy.y, dummy.x, dummy.y);
    if (d < 180) {
        moveTowardPlayer(enemy, 1.3);
        shootProjectile(enemy, "#8c0303", 3.0);
    }
}

function shootProjectile(enemy, hex, speed) {
    if (millis() - enemy.lastAttack > 1200) {
        let targetX = dummy.x + (playerImg.width * 0.65) / 2;
        let targetY = dummy.y + (playerImg.height * 0.65) / 2;

        let angle = atan2(targetY - enemy.y, targetX - enemy.x);
        enemyProjectiles.push({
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

function updateProjectiles() {
    let targetX = dummy.x + (playerImg.width * 0.65) / 2;
    let targetY = dummy.y + (playerImg.height * 0.65) / 2;

    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        let p = enemyProjectiles[i];
        p.x += p.vx;
        p.y += p.vy;

        push();
        noStroke();
        fill(p.color);
        circle(p.x, p.y, 12);
        pop();

        if (dist(p.x, p.y, targetX, targetY) < 22) {
            takeDamage(p.damage);
            enemyProjectiles.splice(i, 1);
            continue;
        }

        if (p.x < 75 || p.x > 525 || p.y < 90 || p.y > 350) {
            enemyProjectiles.splice(i, 1);
        }
    }
}

function killed(index) {
    // remove enemy from screen
    let deadEnemy = activeEnemies[index];

    if (deadEnemy.type == "bat") {
        addCoins(6);
    } else {
        addCoins(3);
    }

    activeEnemies.splice(index, 1);
}

function moveTowardPlayer(enemy, speed) {
    let angle = atan2((dummy.y + (playerImg.height * 0.65) / 2) - enemy.y, (dummy.x + (playerImg.width * 0.65) / 2) - enemy.x);
    enemy.x += cos(angle) * speed;
    enemy.y += sin(angle) * speed;
}