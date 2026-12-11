let attackTimer = 0;
let attackDirection = "right";

let weaponDamage = 15;

function getPlayerX() {
  return dummy.x + playerImg.width * 0.65 / 2;
}

function getPlayerY() {
  return dummy.y + playerImg.height * 0.65 / 2;
}

function combatAttack() {
  if (screen !== "dungeon") {
    return;
  }

  if (attackTimer > 0) {
    return;
  }

  if (equippedWeapon === "") {
    return;
  }

  attackTimer = 12;

  let playerX = getPlayerX();
  let playerY = getPlayerY();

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

  if (equippedWeapon === "Sword") {
    weaponDamage = 5;
  } else if (equippedWeapon === "Dagger") {
    weaponDamage = 3;
  } else if (equippedWeapon === "Mace") {
    weaponDamage = 8;
  }

  if (millis() >= strengthEndTime) {
    strengthBonus = 0;
  }
  weaponDamage = weaponDamage + strengthBonus;


  for (let enemy of activeEnemies) {
    let distance = dist(playerX, playerY, enemy.x, enemy.y);

    if (distance < 85) {
      enemy.hp = enemy.hp - weaponDamage;
    }
  }

  for (let boss of activeBosses) {
    let distance = dist(playerX, playerY, boss.x, boss.y);

    if (distance < 85) {
      boss.hp = boss.hp - weaponDamage;
    }
  }
}

function drawCombatEffects() {
  let playerX = getPlayerX();
  let playerY = getPlayerY();

  if (attackTimer > 0) {
    drawWeaponAttack(playerX, playerY);
    attackTimer = attackTimer - 1;
  }
}

function drawWeaponAttack(playerX, playerY) {
  let weapon;

  if (equippedWeapon === "Sword") {
    weapon = swordIcon;
  } else if (equippedWeapon === "Dagger") {
    weapon = daggerIcon;
  } else if (equippedWeapon === "Mace") {
    weapon = maceIcon;
  } else {
    return;
  }

  let progress = (12 - attackTimer) / 12;
  let angle = -0.8 + progress * 1.2;

  if (attackDirection === "left") {
    angle = PI + 0.8 - progress * 1.2;
  } else if (attackDirection === "down") {
    angle = 0.8 + progress * 1.2;
  } else if (attackDirection === "up") {
    angle = -0.8 - progress * 1.2;
  }

  push();
  translate(playerX, playerY);
  rotate(angle);
  imageMode(CENTER);
  image(weapon, 32, 0, 48, 48);
  pop();
}