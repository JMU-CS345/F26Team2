let directions = ["north", "east", "west"];
let currentDoor = null;

// Door trigger zones (checked against the player's feet, see feetBox()).
// Each one covers the doorway plus ~20px into the room and ~20px past each side
// of the opening, so walking toward the open door is enough; no pixel-perfect lining up.
let doorBoxes = {
    north: { x: 262, y: 0,   w: 96,  h: 110 },  // doorway x 282-338, room starts at y 90
    east:  { x: 505, y: 160, w: 95,  h: 98 },   // doorway y 180-238, room ends at x 525
    west:  { x: 0,   y: 160, w: 95,  h: 98 }    // doorway y 180-238, room starts at x 75
};

// Chest: drawn at full size (96x96), ~10px in from the inner walls.
// Inner floor edges in dungeonLayout.png are roughly x 75-525, y 90-350.
const CHEST_SIZE = 96;
const CHEST_BUFFER = 10;
const FLOOR = { left: 75, right: 525, top: 90, bottom: 350 };
let chestCorners = [
    { x: FLOOR.left + CHEST_BUFFER,               y: FLOOR.top + CHEST_BUFFER },                 // top-left
    { x: FLOOR.right - CHEST_BUFFER - CHEST_SIZE, y: FLOOR.top + CHEST_BUFFER },                 // top-right
    { x: FLOOR.left + CHEST_BUFFER,               y: FLOOR.bottom - CHEST_BUFFER - CHEST_SIZE }, // bottom-left
    { x: FLOOR.right - CHEST_BUFFER - CHEST_SIZE, y: FLOOR.bottom - CHEST_BUFFER - CHEST_SIZE }  // bottom-right
];
let chestPos = null;
let chestClaimed = false;

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Which room of the current dungeon run we're in (1, 2, 3, then the boss on 4).
// Reset to 0 in killedBoss() so the next run starts over.
let roomNumber = 0;
const BOSS_ROOM_NUMBER = 4;

function newRoom() {
    roomNumber++;
    currentDoor = null;
    chestPos = pickRandom(chestCorners);
    chestClaimed = false;
    if (roomNumber === BOSS_ROOM_NUMBER) {
        spawnBossRoom();
    } else {
        spawnDungeonRoom();
    }
}

function drawChest() {
    if (chestPos) {
        if (activeEnemies.length === 0 && activeBosses.length === 0) {
            image(chestOpened, chestPos.x, chestPos.y, CHEST_SIZE, CHEST_SIZE);
        } else {
            image(chestClosed, chestPos.x, chestPos.y, CHEST_SIZE, CHEST_SIZE);
        }
    }
}

function updateDoorLock() {
    if (activeEnemies.length === 0 && activeBosses.length === 0) {
        if (currentDoor === null) {
            currentDoor = pickRandom(directions);
        }
        if (!chestClaimed) {
            addCoins(10); 
            chestClaimed = true;
        }
    }
}

function drawDungeon() {
    if (chestPos == null) {
        newRoom();
    }
    background(dungeonLayout);
    updateDoorLock();
    drawRoom();
    drawChest();
    updateAll();
    updateAllBosses();

    moveInDungeon();
    checkDoorCollision();
    drawDummy();
    drawCombatEffects();

    if (showHitboxes) {
        drawDungeonHitboxes();
    }
}

// ---------- Wall collision ----------
// Press C (debug, see index.html) to toggle red outlines of these boxes.
let showHitboxes = false;

// Solid wall areas, eyeballed from dungeonLayout.png (600x400).
// Room floor is about x 75-525, y 90-350; corridors are the gaps between boxes.
let wallRects = [
    { x: 0,   y: 0,   w: 282, h: 90 },   // top wall, left of north corridor
    { x: 338, y: 0,   w: 262, h: 90 },   // top wall, right of north corridor
    { x: 0,   y: 350, w: 282, h: 50 },   // bottom wall, left of south corridor
    { x: 338, y: 350, w: 262, h: 50 },   // bottom wall, right of south corridor
    { x: 0,   y: 0,   w: 75,  h: 180 },  // left wall, above west corridor
    { x: 0,   y: 238, w: 75,  h: 162 },  // left wall, below west corridor
    { x: 525, y: 0,   w: 75,  h: 180 },  // right wall, above east corridor
    { x: 525, y: 238, w: 75,  h: 162 },  // right wall, below east corridor
    { x: 282, y: 395, w: 56,  h: 5 }     // end of south corridor (stops walking off-screen)
];

// Blocks each doorway while that door is closed.
let closedDoorRects = {
    north: { x: 282, y: 0,   w: 56, h: 90 },
    east:  { x: 525, y: 180, w: 75, h: 58 },
    west:  { x: 0,   y: 180, w: 75, h: 58 }
};

// Only the player's feet collide with walls (so the head can overlap the top wall a bit
// and the player fits through the narrow corridors). Numbers are in screen pixels,
// relative to the sprite's top-left corner at 0.65 scale.
function feetBox() {
    return { x: dummy.x + 26, y: dummy.y + 65, w: 31, h: 16 };
}

function solidRects() {
    let rects = wallRects.slice();
    for (let dir in closedDoorRects) {
        if (dir !== currentDoor) {
            rects.push(closedDoorRects[dir]);
        }
    }
    return rects;
}

// The visible part of the player sprite (the character, not the transparent
// padding around it), relative to the sprite's top-left corner at 0.65 scale.
// Used in the overworld so no part of the player can overlap a building.
function bodyBox() {
    return { x: dummy.x + 23, y: dummy.y + 10, w: 37, h: 71 };
}

// ---- Shared collision helpers (also used by Overworld.js) ----

// True if the given player box overlaps any of the given rects.
function boxHitsAny(boxFn, rects) {
    let b = boxFn();
    for (let r of rects) {
        if (overlaps(b, r)) return true;
    }
    return false;
}

// Normal movement, but undo any step that would put the player's box in a solid rect.
// X and Y are checked separately so the player slides along walls instead of sticking.
// boxFn picks which part of the player collides (feetBox or bodyBox).
function moveWithCollision(rects, boxFn) {
    let oldX = dummy.x;
    let oldY = dummy.y;
    moveDummy();   // dummy.x / dummy.y now hold the new position
    let newY = dummy.y;

    dummy.y = oldY;   // test the horizontal step on its own first
    if (boxHitsAny(boxFn, rects)) dummy.x = oldX;

    dummy.y = newY;
    if (boxHitsAny(boxFn, rects)) dummy.y = oldY;
}

// Debug outlines: red = solid, blue = triggers, green = the player's collision box.
function drawHitboxes(solids, triggers, boxFn) {
    push();
    noFill();
    strokeWeight(2);
    stroke(255, 0, 0);
    for (let r of solids) rect(r.x, r.y, r.w, r.h);
    stroke(0, 150, 255);
    for (let r of triggers) rect(r.x, r.y, r.w, r.h);
    stroke(0, 255, 0);
    let b = boxFn();
    rect(b.x, b.y, b.w, b.h);
    pop();
}

// ---- Dungeon-specific (feet-only, so the player fits through the corridors) ----

function moveInDungeon() {
    moveWithCollision(solidRects(), feetBox);
}

function drawDungeonHitboxes() {
    let d = doorBoxes[currentDoor];
    drawHitboxes(solidRects(), d ? [d] : [], feetBox);
}

// The rectangle the player sprite covers on screen.
// It's drawn from its top-left corner (dummy.x, dummy.y) at 0.65 scale.
function playerBox() {
    return {
        x: dummy.x,
        y: dummy.y,
        w: playerImg.width * 0.65,
        h: playerImg.height * 0.65
    };
}

// True when two rectangles overlap.
function overlaps(a, b) {
    return a.x < b.x + b.w &&
           a.x + a.w > b.x &&
           a.y < b.y + b.h &&
           a.y + a.h > b.y;
}

function checkDoorCollision() {
    let box = doorBoxes[currentDoor];
    if (!box || !overlaps(feetBox(), box)) {
        return;
    }

    // Always spawn the player at the south opening (bottom middle).
    let p = playerBox();
    dummy.x = width / 2 - p.w / 2;
    dummy.y = height - 30 - p.h;
    newRoom();
}

function drawRoom() {
    push();
    imageMode(CENTER);
    switch(currentDoor) {
        case "north":
            image(northOpened, width / 2, height / 2);
            image(eastClosed, width / 2, height / 2);
            image(westClosed, width / 2, height / 2);
            break;
        case "east":
            image(eastOpened, width / 2, height / 2);
            image(northClosed, width / 2, height / 2);
            image(westClosed, width / 2, height / 2);
            break;
        case "west":
            image(westOpened, width / 2, height / 2);
            image(northClosed, width / 2, height / 2);
            image(eastClosed, width / 2, height / 2);
            break;
        default:
            // Locked state: all 3 doors closed while enemies are alive
            image(northClosed, width / 2, height / 2);
            image(eastClosed, width / 2, height / 2);
            image(westClosed, width / 2, height / 2);
            break;
    }
    pop();
    //rect(100, 100, 400, 400);

    // draw whatever door was randomly selected
}