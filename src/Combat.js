let attackTimer = 0;
let attackDirection = "right";
let magicParticles = [];

let weaponDamage = 15;
let magicDamage = 20;
let magicCost = 10;

function getPlayerX() {
  return dummy.x + playerImg.width * 0.65 / 2;
}

function getPlayerY() {
  return dummy.y + playerImg.height * 0.65 / 2;
}

function combatAttack() {
  if (screen !== "dungeon" || attackTimer > 0) {
    return;
  }

  attackTimer = 12;

  let playerX = getPlayerX();
  let playerY = getPlayerY();

  if (abs(mouseX - playerX) > abs(mouseY - playerY)) {
    attackDirection = mouseX > playerX ? "right" : "left";
  } else {
    attackDirection = mouseY > playerY ? "down" : "up";
  }

  for (let enemy of activeEnemies) {
    let distance = dist(playerX, playerY, enemy.x, enemy.y);

    if (distance < 85) {
      enemy.hp -= weaponDamage;
    }
  }
}

function castMagic() {
  if (screen !== "dungeon") {
    return;
  }

  if (!spendMana(magicCost)) {
    return;
  }

  let playerX = getPlayerX();
  let playerY = getPlayerY();

  let magicColor = color(255, 40, 20);

  if (chosenClass === "Ice") {
    magicColor = color(40, 130, 255);
  } else if (chosenClass === "Psychic") {
    magicColor = color(160, 60, 220);
  }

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

  for (let enemy of activeEnemies) {
    let distance = dist(playerX, playerY, enemy.x, enemy.y);

    if (distance < 130) {
      enemy.hp -= magicDamage;
    }
  }
}

function drawCombatEffects() {
  let playerX = getPlayerX();
  let playerY = getPlayerY();

  if (attackTimer > 0) {
    drawWeaponAttack(playerX, playerY);
    attackTimer--;
  }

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

function drawWeaponAttack(playerX, playerY) {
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