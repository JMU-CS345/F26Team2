
let buyPotionButton1;
let buyPotionButton2;
let buyPotionButton3;

let healOwnedText;
let manaOwnedText;
let strengthOwnedText;

function setupPotions() {
  buyPotionButton1 = makePotionBuyButton(420, 115, "Heal Potion", 15);
  buyPotionButton2 = makePotionBuyButton(420, 178, "Mana Potion", 35);
  buyPotionButton3 = makePotionBuyButton(420, 241, "Strength Potion", 25);

  healOwnedText = createP("OWNED: 0");
  healOwnedText.position(425, 129);
  healOwnedText.style("font-size", "11px");
  healOwnedText.style("color", "#783747");

  manaOwnedText = createP("OWNED: 0");
  manaOwnedText.position(425, 192);
  manaOwnedText.style("font-size", "11px");
  manaOwnedText.style("color", "#783747");

  strengthOwnedText = createP("OWNED: 0");
  strengthOwnedText.position(425, 254);
  strengthOwnedText.style("font-size", "11px");
  strengthOwnedText.style("color", "#783747");
}

function drawPotions() {
  image(potionBg, 0, 0, width, height);

  stroke(0);
  strokeWeight(35);
  noFill();
  rect(3, 3, 594, 394);

  fill(245, 217, 142);
  noStroke();
  textSize(38);
  textStyle(BOLD);
  textAlign(LEFT, BASELINE);
  text("POTIONS", 90, 120);
  textAlign(LEFT, CENTER);

  fill(245, 217, 142);
  stroke(115, 48, 64);
  strokeWeight(2);
  rect(95, 125, 160, 175);

  image(potionPlayer, 77, 130);

  fill(245, 217, 142);
  stroke(115, 48, 64);
  strokeWeight(2);
  rect(265, 90, 240, 210);

  fill(255, 249, 245);
  rect(275, 100, 220, 55);
  rect(275, 163, 220, 55);
  rect(275, 226, 220, 55);

  fill(95, 42, 53);
  noStroke();
  textAlign(LEFT);
  textSize(13);
  textStyle(BOLD);

  text("Heal Potion", 327, 117);
  text("Mana Potion", 327, 180);
  text("Strength Potion", 327, 243);

  image(healIcon, 270, 97);
  image(manaIcon, 270, 162);
  image(strengthIcon, 270, 225);

  textSize(12);
  textStyle(NORMAL);

  text("15 coins", 327, 140);
  text("35 coins", 327, 202);
  text("25 coins", 327, 265);

  fill(234, 198, 111);
  stroke(115, 48, 64);
  strokeWeight(2);
  rect(95, 280, 410, 75);

  fill(115, 48, 64);
  noStroke();
  textSize(15);
  textStyle(BOLD);
  text("DESCRIPTION", 110, 295);

  fill(65, 40, 43);
  textSize(12);
  textStyle(NORMAL);

  text("Welcome to the Potion Shop! Explore our collection of Health, Mana", 110, 315);
  text("and Strength potions to improve your abilities and prepare for battle!", 110, 333);

  textSize(10);
  textStyle(BOLD);
  text("You can carry a maximum of 5 potions total.", 110, 348);
}

function makePotionBuyButton(x, y, potionName, price) {
  let button = createButton("BUY");
  button.position(x, y);
  button.style("width", "65px");
  button.style("height", "22px");
  button.style("font-size", "11px");
  button.style("background-color", "#783747");
  button.style("color", "white");
  button.style("border", "2px solid #4b232b");

  button.mousePressed(function() {
    let totalPotions = healPotions + manaPotions + strengthPotions;

    if (totalPotions >= maxPotions) {
      button.html("MAX 5");

      setTimeout(function() {
        button.html("BUY");
      }, 1200);
    }
    else if (spendCoins(price)) {

      if (potionName === "Heal Potion") {
        if (healPotions === 0) {
          potionOrder.push("Heal Potion");
        }

        healPotions++;
        healOwnedText.html("OWNED: " + healPotions);
      }
      else if (potionName === "Mana Potion") {
        if (manaPotions === 0) {
          potionOrder.push("Mana Potion");
        }

        manaPotions++;
        manaOwnedText.html("OWNED: " + manaPotions);
      }
      else if (potionName === "Strength Potion") {
        if (strengthPotions === 0) {
          potionOrder.push("Strength Potion");
        }

        strengthPotions++;
        strengthOwnedText.html("OWNED: " + strengthPotions);
      }
    }
  });

  return button;
}

function showPotions() {
  potionButtons().forEach(button => button.show());

  healOwnedText.show();
  manaOwnedText.show();
  strengthOwnedText.show();
}

function hidePotions() {
  potionButtons().forEach(button => button.hide());

  healOwnedText.hide();
  manaOwnedText.hide();
  strengthOwnedText.hide();
}

function potionButtons() {
  return [buyPotionButton1, buyPotionButton2, buyPotionButton3];
}
