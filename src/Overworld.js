// Overworld screen. Called from draw() in sketch.js.
// (Canvas is created once in sketch.js: createCanvas(600, 400))

// Invisible trigger at the top-middle of the overworld (top-left corner + size).
// Uses literal numbers because p5's `width` doesn't exist yet when this file loads.
let dungeonEntrance = { x: 600 / 2 - 150 / 2, y: 20, w: 150, h: 40 };


// Solid areas the player can't enter (same system as the dungeon walls; press C to
// see them as red outlines). Eyeballed from the drawn overworld (600x400).
// Unlike the dungeon, the player's whole visible body collides here (bodyBox),
// so no part of the sprite can overlap a building.
let overworldWalls = [
  { x: 0,   y: 0,   w: 232, h: 150 },  // left stone wall + grass behind it
  { x: 378, y: 0,   w: 222, h: 150 },  // right stone wall + grass behind it
  { x: 10,  y: 150, w: 205, h: 115 },  // weapon shop tent
  { x: 400, y: 150, w: 200, h: 90 },  // potion shop cart
  { x: 0,   y: 0,   w: 10,  h: 400 },  // black border: left
  { x: 590, y: 0,   w: 10,  h: 400 },  // black border: right
  { x: 0,   y: 0,   w: 600, h: 10 },   // black border: top
  { x: 0,   y: 390, w: 600, h: 10 }    // black border: bottom
];


function drawOverworld() {
  const sx = 750, sy = 0, sw = 450, sh = 345;   // wall region in wall.png
  const s = 0.5;                                // scale
  background(bg);
  strokeWeight(0);
  push();
  imageMode(CENTER);
  push();
  translate(10, 10);   // wall's center
  scale(-1, 1);        // flip horizontally in place
  image(wall, -110, 85, sw * s, sh * s, sx, sy, sw, sh);
  pop();
  image(wall, 490, 95, sw * s, sh * s, sx, sy, sw, sh);
  pop();
  push();
  imageMode(CENTER);
  image(weaponShopPic, 100, 230, weaponShopPic.width * 0.6, weaponShopPic.height * 0.6);
  pop();
  push();
  imageMode(CENTER);
  image(weaponShopNPC, 100, 230, weaponShopNPC.width * 0.6, weaponShopNPC.height * 0.6);
  pop();
  noFill();
  stroke(0);
  strokeWeight(20);
  rect(0, 0, 600, 400);
  push();
  imageMode(CENTER);   // (479, 185) is the sprite's center
  image(potionShopPic, 479, 205, potionShopPic.width * 0.6, potionShopPic.height * 0.6);
  pop();

  moveWithCollision(overworldWalls, bodyBox);
  drawDummy();

  if (showHitboxes) {
    drawHitboxes(overworldWalls, [], bodyBox);
  }

  enterDungeon();

  if (nearbyShop()) {
    push();
    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    textSize(14);
    text("Press E to enter", dummy.x, dummy.y - 25);
    pop();
  }
}

// Shop footprints (match what drawOverworld draws).
// The green box is the weapon shop (placeholder art).
function shopRects() {
  return [
    { name: "weaponshop", x: 15, y: 175, w: 150, h: 150 },
    // potion shop sprite is drawn centered on (479, 185), so shift to its top-left corner
    { name: "potionshop",
      x: 479 - potionShopPic.width * 0.3, y: 185 - potionShopPic.height * 0.3,
      w: potionShopPic.width * 0.6, h: potionShopPic.height * 0.6 },
  ];
}

// Returns the name of a shop close enough to enter, or null.
function nearbyShop() {
  const reach = 30;
  for (let s of shopRects()) {
    let cx = constrain(dummy.x, s.x, s.x + s.w);   // closest point on the rect
    let cy = constrain(dummy.y, s.y, s.y + s.h);
    if (dist(dummy.x, dummy.y, cx, cy) < reach) return s.name;
  }
  return null;
}

// Called every frame from drawOverworld(), after the player moves.
function enterDungeon() {
  if (overlaps(playerBox(), dungeonEntrance)) {
    // Spawn at the south opening of the first dungeon room.

    let p = playerBox();
    dummy.x = 600 / 2 - p.w / 2;
    dummy.y = 400 - 30 - p.h;
    currentDoor = null;   // pick a fresh room on entry
    goTo("dungeon");
  }
}


