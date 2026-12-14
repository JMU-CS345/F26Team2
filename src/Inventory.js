let inventoryWeapons = [];
let equippedWeapon = "";

let healPotions = 0;
let manaPotions = 0;
let strengthPotions = 0;

let maxPotions = 5;
let potionOrder = [];

function buyWeapon(weaponName, cost, button, x, y) {

  // Check if the player already owns this weapon
  if (inventoryWeapons.includes(weaponName)) {

    // Switch to another weapon the player owns
    if (equippedWeapon === weaponName) {
      equippedWeapon = "";
    } else {
      equippedWeapon = weaponName;
    }
    updateWeaponButtons();

  } else {

    // Buy a new weapon
    if (spendCoins(cost)) {
      inventoryWeapons.push(weaponName);
      equippedWeapon = weaponName;
      updateWeaponButtons();
    } else {  
      if (button) {
        button.showingError = true;

        button.html("NOT ENOUGH");
        button.style("font-size", '11px');
        button.style("color", "white");
        if (x !== undefined && y !== undefined) {
          button.position(x, y);
        }
        button.style("background-color", "#8b0000");

        setTimeout(() => {
          button.showingError = false;
          button.html("BUY");
          if (x !== undefined && y !== undefined) {
            button.position(x, y);
          }
          button.style("font-size", '13px');
          button.style("background-color", "#783747");
          updateWeaponButtons();
        }, 1000);
      }
    }
  }
}


function updateWeaponButtons() {

  // Sword
  if (typeof buyWeaponButton1 !== 'undefined' && buyWeaponButton1 && !buyWeaponButton1.showingError) {
    if (!inventoryWeapons.includes("Sword")) {
      buyWeaponButton1.html("BUY");
    } else if (equippedWeapon === "Sword") {
      buyWeaponButton1.html("UNEQUIP");
    } else {
      buyWeaponButton1.html("EQUIP");
    }
  }

  // Dagger
  if (typeof buyWeaponButton2 !== 'undefined' && buyWeaponButton2 && !buyWeaponButton2.showingError) {
    if (!inventoryWeapons.includes("Dagger")) {
      buyWeaponButton2.html("BUY");
    } else if (equippedWeapon === "Dagger") {
      buyWeaponButton2.html("UNEQUIP");
    } else {
      buyWeaponButton2.html("EQUIP");
    }
  }

  // Mace
  if (typeof buyWeaponButton3 !== 'undefined' && buyWeaponButton3 && !buyWeaponButton3.showingError) {
    if (!inventoryWeapons.includes("Mace")) {
      buyWeaponButton3.html("BUY");
    } else if (equippedWeapon === "Mace") {
      buyWeaponButton3.html("UNEQUIP");
    } else {
      buyWeaponButton3.html("EQUIP");
    }
  }

}


function drawInventoryBar() {
  image(inventoryBar, 0, 200, 600, 200);

  // First slot: Equipped weapon
  if (equippedWeapon === "Sword") {
    image(swordIcon, 210, 362, 30, 30);
  } else if (equippedWeapon === "Dagger") {
    image(daggerIcon, 210, 359, 36, 36);
  } else if (equippedWeapon === "Mace") {
    image(maceIcon, 210, 362, 25, 28);
  }

  // Potion slots
  for (let i = 0; i < potionOrder.length; i++) {
    let potionName = potionOrder[i];
    let x = 250 + i * 40;
    let amount = 0;

    if (potionName === "Heal Potion") {
      amount = healPotions;
    } else if (potionName === "Mana Potion") {
      amount = manaPotions;
    } else if (potionName === "Strength Potion") {
      amount = strengthPotions;
    }

    if (amount === 0) {
      continue;
    }

    if (potionName === "Heal Potion") {
      image(healIcon, x, 364, 35, 35);
    } else if (potionName === "Mana Potion") {
      image(manaIcon, x, 364, 35, 35);
    } else if (potionName === "Strength Potion") {
      image(strengthIcon, x, 364, 35, 35);
    }

    if (amount > 1) {
      push();
      noStroke();
      fill(255);
      textSize(11);
      textAlign(CENTER, CENTER);
      text("x" + amount, x + 32, 385);
      pop();
    }
  }
}

// resets player's entire inventory. used in Death.js
function resetInventory() {
  inventoryWeapons = [];
  equippedWeapon = "";
  healPotions = 0;
  manaPotions = 0;
  strengthPotions = 0;
  potionOrder = [];

  // resetting potion shop text
  healOwnedText.html("OWNED: " + healPotions);
  manaOwnedText.html("OWNED: " + manaPotions);
  strengthOwnedText.html("OWNED: " + strengthPotions);

  // resetting weapon shop text
  updateWeaponButtons();
}

// resets player's potion inventory when pressing "continue"
function resetPotions() {
  healPotions = 0;
  manaPotions = 0;
  strengthPotions = 0;
  potionOrder = [];

  // resetting potion shop text
  healOwnedText.html("OWNED: " + healPotions);
  manaOwnedText.html("OWNED: " + manaPotions);
  strengthOwnedText.html("OWNED: " + strengthPotions);
}

