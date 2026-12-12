let screen = "start";
let chosenClass = "";
let logo, font, firePic, icePic, mindPic, potionShopPic, playerImg, backDrop;
let potionBg, weaponBg, potionPlayer, weaponPlayer, potionNPC, weaponNPC;
let strengthIcon, healIcon, manaIcon;
let daggerIcon, maceIcon, swordIcon, coinIcon, inventoryBar;
let hairImgs = [], toneImgs = [];
let outfitImgs = { Fire: [], Ice: [], Psychic: [] };
let particles = [];
let colors = ['#de0000', '#800080', '#83f0ff'];
let enemyImage = {};
let activeEnemies = [];
let healthBarImg, manaBarImg;
let babySlimeImg, slimeImg, batImg, eyeImg, bossImage;
let walkSheetImg;
let deathImg;
let gameIntroVid;

function preload() {
  logo = loadImage("assets/images/logo.png");
  font = loadFont("assets/font/Redaction35-Regular.ttf");
  firePic = loadImage("assets/images/fire_symbol-32x.PNG");
  icePic = loadImage("assets/images/ice_symbol-32x.PNG");
  mindPic = loadImage("assets/images/psych_symbol-64x.PNG");

  // Town Assets
  potionShopPic = loadImage("assets/images/potion_shop.png");
  weaponShopPic = loadImage("assets/images/weapon_shop.png");
  weaponShopNPC = loadImage("assets/images/weapon_shop_npc.png");
  playerImg = loadImage("assets/character/BasePlayerSprite.png");
  backDrop = loadImage("assets/images/custom_back_drop.png");
  bg = loadImage("assets/images/bg.png");
  wall = loadImage("assets/images/wall.png");

  coinIcon = loadImage("assets/images/Coin.png");
  inventoryBar = loadImage("assets/images/inventoryBar.png");

  coinIcon = loadImage("assets/images/coinbg.png");

  // Dungeon Assets
  dungeonLayout = loadImage("assets/images/dungeonLayout.png");
  northOpened = loadImage("assets/images/northOpened.png");
  northClosed = loadImage("assets/images/northClosed.png");
  eastOpened = loadImage("assets/images/eastOpened.png");
  eastClosed = loadImage("assets/images/eastClosed.png");
  westOpened = loadImage("assets/images/westOpened.png");
  westClosed = loadImage("assets/images/westClosed.png");
  chestClosed = loadImage("assets/images/chestClosed.png");
  chestOpened = loadImage("assets/images/chestOpened.png");
  bossImage = loadImage("assets/dungeon/miniBoss.png");


  // Shop assets 
  potionBg = loadImage("assets/images/woodd.jpg");
  potionNPC = loadImage("assets/images/PotionShopNPC.png");
  weaponNPC = loadImage("assets/images/WeaponNPC.png");
  weaponBg = potionBg;
  potionPlayer = potionNPC;
  weaponPlayer = weaponNPC;
  strengthIcon = loadImage("assets/images/StrengthPotion.png");
  manaIcon = loadImage("assets/images/ManaPotion.png");
  healIcon = loadImage("assets/images/HealPotion.png");
  daggerIcon = loadImage("assets/images/DaggerIcon.png");
  maceIcon = loadImage("assets/images/MaceIcon.png");
  swordIcon = loadImage("assets/images/SwordIcon.png");

  // Instruction assets
  gameIntroVid = createVideo("assets/videos/GameIntro.mp4");
  gameIntroVid.hide();

  // character selection
  for (let i = 1; i <= 3; i++) {
    hairImgs.push(loadImage("assets/character/Hair" + i + ".png"));
    toneImgs.push(loadImage("assets/character/Tone" + i + ".png"));
    
    for (let m of ["Fire", "Ice","Psychic"]) {
      outfitImgs[m].push(loadImage("assets/character/" + m + "Outfit" + i + ".png"));
    }
  }

  // dungeon 
  manaBarImg = loadImage("assets/dungeon/manaBar.png");
  healthBarImg = loadImage("assets/dungeon/healthBar.png");
  babySlimeImg = loadImage("assets/dungeon/babySlime.png");
  batImg = loadImage("assets/dungeon/bat.png");
  slimeImg = loadImage("assets/dungeon/bigSlime.png");
  eyeImg = loadImage("assets/dungeon/eye.png");

  // connection 
  enemyImage["bat"] = batImg;
  enemyImage["slime"] = slimeImg;
  enemyImage["baby_slime"] = babySlimeImg;
  enemyImage["eye"] = eyeImg;

  // death screen
  deathImg = loadImage("assets/images/deathScreen.png");

  // walking
  walkSheetImg = loadImage("assets/character/frontWalkSpritesheet.png");
}

function setup() {
  createCanvas(600, 400);
  textFont(font);
  textAlign(CENTER, CENTER);

  for (let i = 0; i < 250; i++) {
    particles.push(new Particle());
  }

  setupCredits();
  setupStart();
  setupClass();
  setupCustom();
  setupPotions();
  setupWeapons();
  setupDeath();
  goTo("start");
}

function draw() {
  background(0);
  for (let p of particles) {
      p.move();
      p.display();
      p.checkEdges();
  }
  if (screen === "start") {
    drawStart();
  } else if (screen === "class") {
    drawClass();
  } else if (screen == "overworld") {
    drawOverworld();
  } else if (screen === "potionshop") {
    drawPotions();
  } else if (screen === "weaponshop") {
    drawWeapons();
  } else if (screen === "dungeon") {
    drawDungeon();
    updateSpellProjectile();
  } else if (screen === "custom") {
    drawCustom();
  } else if (screen === "death") {
    drawDeath();
  } else if (screen === "credits") {
    drawCredits();
  } else if (screen === "gameintro") {
    drawInstructions();
  }

  if (screen === "overworld" || screen === "dungeon") {
    drawInventoryBar();
  }

  if (COIN_SCREENS.includes(screen)) {
    drawCoins();
  }

  if (COIN_SHOPS.includes(screen)) {
    drawCoinsShops();
  }

  if (screen === "overworld" || screen === "dungeon") {
    drawStatsHUD();
  }
}

function keyPressed() {
  if (screen === "overworld" && (key === "e" || key === "E")) {
    let shop = nearbyShop();
    if (shop) goTo(shop);
  } else if (screen === "dungeon" && key >= "2" && key <= "4") {
    let index = Number(key) - 2;
    usePotionAtPosition(index);
  } else if (screen === "dungeon" && (key === "e" || key === "E")) {
    spellProjectile();
  } else if (keyCode === ESCAPE && (screen === "potionshop" || screen === "weaponshop")) {
    goTo("overworld");
  }
}

function mousePressed() {
  if (screen === "dungeon") {
    combatAttack();
  }
}

function goTo(name) {
  let perviousScreen = screen;
  screen = name;
  if (typeof textAlign === "function") {
    textAlign(CENTER, CENTER);
  }

  hideStart();
  hideClass();
  hideCustom();
  hidePotions();
  hideWeapons();
  hideDeath();
  hideCredits();

  if (name === "start") {
    showStart();
    if (typeof dummy !== "undefined") {
      dummy.x = 260;
      dummy.y = 300;
    }
  } else if (name === "credits") {
    showCredits();
  } else if (name === "class") {
    showClass();
  } else if (name === "custom") {
    showCustom();
  } else if (name === "potionshop") {
    showPotions();
  } else if (name === "weaponshop") {
    showWeapons();
  } else if (name === "gameintro") {
    startVideo();
  } else if (name === "overworld") {
    const savedPlayer = sessionStorage.getItem("Player_Appearance");
    if (savedPlayer && player) {
      Object.assign(player, JSON.parse(savedPlayer));
    }

    if (perviousScreen === "custom" || perviousScreen === "death") {
      dummy.x = 260;
      dummy.y = 300;
    }
    
  } else if (name === "death") {
    showDeath();
  }
}

class Particle {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(0.5, 1);
    this.xSpeed = random(-0.3, 0.3);
    this.ySpeed = random(-0.3, 0.3);

    this.hex = random(colors);
  }

  move() {
    this.x += this.xSpeed;
    this.y += this.ySpeed;
  }

  display() {
    let glow = color(this.hex);

    stroke(glow);
    strokeWeight(this.size * 4);

    fill(red(glow), green(glow), blue(glow));
    ellipse(this.x, this.y, this.size);

    noStroke();
    fill(this.hex);
    ellipse(this.x, this.y, this.size);
  }

  checkEdges() {
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }
}