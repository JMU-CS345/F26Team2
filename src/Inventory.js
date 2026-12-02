
let inventoryWeapons = [];
let equippedWeapon = "";

function buyWeapon(weaponName, cost) {

  // Check if the player already owns this weapon
  if (inventoryWeapons.includes(weaponName)) {

    // Switch to another weapon the player owns
    equippedWeapon = weaponName;

  } else {

    // Buy a new weapon
    if (spendCoins(cost)) {
      inventoryWeapons.push(weaponName);
      equippedWeapon = weaponName;
    } else {
      console.log("Not enough coins!");
    }
  }

  updateWeaponButtons();
}


function updateWeaponButtons() {

  // Sword
  if (!inventoryWeapons.includes("Sword")) {
    buyWeaponButton1.html("BUY");
  } else if (equippedWeapon === "Sword") {
    buyWeaponButton1.html("UNEQUIP");
  } else {
    buyWeaponButton1.html("EQUIP");
  }

  // Dagger
  if (!inventoryWeapons.includes("Dagger")) {
    buyWeaponButton2.html("BUY");
  } else if (equippedWeapon === "Dagger") {
    buyWeaponButton2.html("UNEQUIP");
  } else {
    buyWeaponButton2.html("EQUIP");
  }

  // Mace
  if (!inventoryWeapons.includes("Mace")) {
    buyWeaponButton3.html("BUY");
  } else if (equippedWeapon === "Mace") {
    buyWeaponButton3.html("UNEQUIP");
  } else {
    buyWeaponButton3.html("EQUIP");
  }
}
