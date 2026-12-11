let startMode = "menu"; // "start" | "playing" | "credits"
let playBtn, creditsBtn, backBtn;

function makeStartBtn(label, y) {
  let b = createButton(label);
  b.size(160, 50);
  b.style('background', '#3C3C3C');
  b.style('color', '#FFFFFF');
  b.style('font-family', 'Redaction35-Regular');
  b.style('font-size', '32px');
  b.style('cursor', 'pointer');
  b.position(width / 2 - 80, y);
  return b;
}

function setupStart() {
  playBtn = makeStartBtn("Play", height * 0.55);
  creditsBtn = makeStartBtn("Credits", height * 0.55 + 65);

  playBtn.mousePressed(() => goTo("class"));
  creditsBtn.mousePressed(() => goTo("credits"));
}

function drawStart() {
  push();   // keep imageMode(CENTER) from leaking into other screens
  imageMode(CENTER);
  let w = 480;
  let h = w * logo.height / logo.width;
  image(logo, width / 2, h / 2 + 5, w, h);
  pop();
}

function showStart() { playBtn.show(); creditsBtn.show(); }
function hideStart() { playBtn.hide(); creditsBtn.hide(); }