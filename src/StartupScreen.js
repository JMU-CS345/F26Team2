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

  setStartMode("menu");
}

function setStartMode(mode) {
  startMode = mode;

  if (mode === "credits") {
    if (playBtn) playBtn.hide();
    if (creditsBtn) creditsBtn.hide();
    if (backBtn) backBtn.show();
    if (typeof returnBtn !== "undefined" && returnBtn) returnBtn.show();
  } else {
    if (backBtn) backBtn.hide();
    if (typeof returnBtn !== "undefined" && returnBtn) returnBtn.hide();
    if (playBtn) playBtn.show();
    if (creditsBtn) creditsBtn.show();
  }
}

function drawStart() {
  push();   // keep imageMode(CENTER) from leaking into other screens
  imageMode(CENTER);
  let w = 480;
  let h = w * logo.height / logo.width;
  image(logo, width / 2, h / 2 + 5, w, h);
  pop();
}

function showStart() { setStartMode("menu"); }
function hideStart() {
  if (playBtn) playBtn.hide();
  if (creditsBtn) creditsBtn.hide();
  if (backBtn) backBtn.hide();
}