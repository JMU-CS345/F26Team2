
let playerX = 300;
let playerY = 200;
let playerSpeed = 3;

let enemyX = 420;
let enemyY = 200;
let enemySpeed = 1;

let enemyAlive = true;
let enemyHits = 0;
let enemyHitsNeeded = 3;
let enemySize = 24;
let enemyFlash = 0;
let enemyFading = false;

let knockbackX = 0;
let knockbackY = 0;

let attackTimer = 0;
let attackDirection = "right";

let magicParticles = [];

let chosenWeapon = "Mace";
let mageClass = "Ice";


function setupCombat() {
  playerX = 300;
  playerY = 200;

  enemyX = 420;
  enemyY = 200;

  enemyAlive = true;
  enemyHits = 0;
  enemySize = 24;
  enemyFlash = 0;
  enemyFading = false;

  knockbackX = 0;
  knockbackY = 0;

  magicParticles = [];

  // Choose how many hits the enemy needs
  if (chosenWeapon === "Dagger") {
    enemyHitsNeeded = 4;
  } else if (chosenWeapon === "Mace") {
    enemyHitsNeeded = 2;
  } else {
    enemyHitsNeeded = 3;
  }
}


function drawCombat() {
  image(combatBg, 0, 0);

  // Move player
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    playerX -= playerSpeed;
  }

  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    playerX += playerSpeed;
  }

  if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
    playerY -= playerSpeed;
  }

  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
    playerY += playerSpeed;
  }

  // Keep player inside the room
  playerX = constrain(playerX, 95, 497);
  playerY = constrain(playerY, 110, 329);

  // Move enemy toward player
  if (enemyAlive && !enemyFading) {
    if (enemyX < playerX) {
      enemyX += enemySpeed;
    } else if (enemyX > playerX) {
      enemyX -= enemySpeed;
    }

    if (enemyY < playerY) {
      enemyY += enemySpeed;
    } else if (enemyY > playerY) {
      enemyY -= enemySpeed;
    }

    enemyX += knockbackX;
    enemyY += knockbackY;

    knockbackX *= 0.75;
    knockbackY *= 0.75;
  }

  // Shrink enemy when defeated
  if (enemyFading) {
    enemySize -= 1;

    if (enemySize <= 0) {
      enemyAlive = false;
    }
  }

  // Draw enemy
  if (enemyAlive) {
    drawEnemy();
  }

  // Draw player
  push();
  translate(playerX, playerY);
  scale(0.65);
  imageMode(CORNER);

  let x = -playerImg.width / 2;
  let y = -playerImg.height / 2;

  image(playerImg, x, y);
  image(hairImg, x, y);
  image(toneImg, x, y);
  image(outfitImg, x, y);

  pop();

  // Draw weapon swing
  if (attackTimer > 0) {
    drawWeaponAttack();
    attackTimer--;
  }

  // Move and draw magic particles
  for (let i = magicParticles.length - 1; i >= 0; i--) {
    let p = magicParticles[i];

    p.x += p.speedX;
    p.y += p.speedY;
    p.life--;

    noStroke();
    fill(p.color);
    circle(p.x, p.y, 5);

    if (p.life <= 0) {
      magicParticles.splice(i, 1);
    }
  }
}


// Draw purple dot enemy
function drawEnemy() {
  noStroke();

  if (enemyFlash > 0) {
    fill(255);
    enemyFlash--;
  } else {
    fill(140, 60, 190);
  }

  circle(enemyX, enemyY, enemySize);
}


// Left click to attack
function combatAttack() {
  if (attackTimer > 0) {
    return;
  }

  attackTimer = 12;

  // Find the direction of the mouse
  if (abs(mouseX - playerX) > abs(mouseY - playerY)) {
    if (mouseX > playerX) {
      attackDirection = "right";
    } else {
      attackDirection = "left";
    }
  } else {
    if (mouseY > playerY) {
      attackDirection = "down";
    } else {
      attackDirection = "up";
    }
  }

  if (!enemyAlive || enemyFading) {
    return;
  }

  let distance = dist(playerX, playerY, enemyX, enemyY);

  // Check if enemy is close enough
  if (distance < 85) {
    enemyHits++;
    enemyFlash = 8;

    // Push enemy backward
    if (enemyX > playerX) {
      knockbackX = 3;
    } else {
      knockbackX = -3;
    }

    if (enemyY > playerY) {
      knockbackY = 3;
    } else {
      knockbackY = -3;
    }

    // Defeat enemy after enough hits
    if (enemyHits >= enemyHitsNeeded) {
      enemyFading = true;
    }
  }
}


// Draw weapon swing
function drawWeaponAttack() {
  let weapon = swordIcon;

  if (chosenWeapon === "Dagger") {
    weapon = daggerIcon;
  } else if (chosenWeapon === "Mace") {
    weapon = maceIcon;
  }

  let progress = (12 - attackTimer) / 12;
  let weaponX = 0;
  let weaponY = 0;

  if (attackDirection === "right") {
    weaponX = 30;
    weaponY = -15 + progress * 30;
  } else if (attackDirection === "left") {
    weaponX = -30;
    weaponY = 15 - progress * 30;
  } else if (attackDirection === "down") {
    weaponX = 15 - progress * 30;
    weaponY = 30;
  } else {
    weaponX = -15 + progress * 30;
    weaponY = -30;
  }

  push();
  imageMode(CENTER);
  image(weapon, playerX + weaponX, playerY + weaponY, 40, 40);
  pop();
}


// Press E for magic
function castMagic() {
  let magicColor = color(255, 40, 20);

  if (mageClass === "Ice") {
    magicColor = color(40, 130, 255);
  } else if (mageClass === "Mind") {
    magicColor = color(160, 60, 220);
  }

  // Create magic particles
  for (let i = 0; i < 12; i++) {
    magicParticles.push({
      x: playerX,
      y: playerY,
      speedX: random(-2.5, 2.5),
      speedY: random(-2.5, 2.5),
      color: magicColor,
      life: 22
    });
  }
}
