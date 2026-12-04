
let combatBg;

let playerImg;
let hairImg;
let toneImg;
let outfitImg;

let swordIcon;
let daggerIcon;
let maceIcon;

function preload() {
  // Dungeon background
  combatBg = loadImage("assets/images/CONCEPTdungeonCloseDoors.png");

  // Temporary character appearance
  playerImg = loadImage("assets/character/BasePlayerSprite.png");
  hairImg = loadImage("assets/character/Hair1.png");
  toneImg = loadImage("assets/character/Tone1.png");
  outfitImg = loadImage("assets/character/FireOutfit1.png");

  // Weapons
  swordIcon = loadImage("assets/images/SwordIcon.png");
  daggerIcon = loadImage("assets/images/DaggerIcon.png");
  maceIcon = loadImage("assets/images/MaceIcon.png");
}

function setup() {
  createCanvas(600, 400);
  setupCombat();
}

function draw() {
  drawCombat();
}

function keyPressed() {
  if (key === "e" || key === "E") {
    castMagic();
  }
}

function mousePressed() {
  combatAttack();
}
