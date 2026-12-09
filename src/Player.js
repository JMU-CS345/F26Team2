let player = { tone: 1, hair: 1, outfit: 1, mage: "" };

function drawPlayer(x, y) {
    push();
    imageMode(CORNER);
    image(playerImg, x, y);
    image(hairImgs[player.hair - 1], x, y);
    image(toneImgs[player.tone - 1], x, y);
    let outfits = outfitImgs[player.mage];
    if (outfits && outfits[player.outfit - 1]) {
        image(outfits[player.outfit - 1], x, y);
    }
    pop();
}
`   `
// Super simple placeholder player for the overworld: a circle moved with WASD / arrow keys.
let dummy = { x: 260, y: 300, r: 10, speed: 2 };

let animFrame = 0;
let animTimer = 0;
let moving = false;
let facingLeft = false;

function moveDummy() {
    moving = false;

    // A
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
        dummy.x -= dummy.speed;
        moving = true;
        facingLeft = true;
    } 
    // D
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
        dummy.x += dummy.speed;
        moving = true;
        facingLeft = false;
    }
    // W
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
        dummy.y -= dummy.speed;
        moving = true;
    }
    // S
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
        dummy.y += dummy.speed;
        moving = true;
    }

    dummy.x = constrain(dummy.x, 20, width - 20);   // stay inside the black border
    dummy.y = constrain(dummy.y, 20, height - 20);

    if (moving) {
        animTimer++;
        if (animTimer >= 7) {
            animFrame = (animFrame + 1) % 4;
            animTimer = 0;
        }
    } else {
        animFrame = 0;
        animTimer = 0;
    }
}

function drawDummy() {
    if (!player.mage) {
        player.mage = chosenClass;
    }
    
    let totalFrames = 4;
    let frameW = walkSheetImg.width / totalFrames;
    let frameH = walkSheetImg.height;
    let sx = animFrame * frameW;
    let pixel = playerImg.height / 32;
    let stepDropY = (animFrame === 1 || animFrame === 3) ? pixel : 0;

    push();

    translate(dummy.x + (playerImg.width * 0.65) / 2, dummy.y + (playerImg.height * 0.65) / 2);

    if (facingLeft) {
        scale(-1, 1);
    }

    scale(0.65);
    imageMode(CORNER);

    let drawX = -playerImg.width / 2;
    let drawY = -playerImg.height / 2;
    let legStartRatio = 0.75;
    let srcLegY = frameH * legStartRatio;
    let srcLegH = frameH * (1 - legStartRatio);
    let destLegY = drawY + playerImg.height * legStartRatio;
    let destLegH = playerImg.height * (1 - legStartRatio);

    image(walkSheetImg, drawX, destLegY, playerImg.width, destLegH, sx, srcLegY, frameW, srcLegH);

    let bodyKeep = playerImg.height * 0.82;
    image(playerImg, drawX, drawY + stepDropY, playerImg.width, bodyKeep, 0, 0, playerImg.width, bodyKeep);
    image(hairImgs[player.hair - 1], drawX, drawY + stepDropY);
    image(toneImgs[player.tone - 1], drawX, drawY + stepDropY, playerImg.width, bodyKeep, 0, 0, playerImg.width, bodyKeep);

    let outfits = outfitImgs[player.mage];
    if (outfits && outfits[player.outfit - 1]) {
        image(outfits[player.outfit - 1], drawX, drawY + stepDropY, playerImg.width, bodyKeep, 0, 0, playerImg.width, bodyKeep);
    }

    pop();
}

function savePlayerData(data) {
    const jsonString = JSON.stringify(data);

    sessionStorage.setItem("Player_Appearance", jsonString);
<<<<<<< HEAD
}
=======
}
>>>>>>> 5c24e9acbc120384a9ae20c81270e97eb857f64a
