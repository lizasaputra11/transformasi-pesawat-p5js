// Transformasi Geometri 2D pada Objek Pesawat (p5.js)

let x = 300;          // posisi pesawat (translasi)
let y = 200;
let sudut = 0;        // sudut putar (rotasi)
let ukuran = 1;       // faktor skala
let cermin = 1;       // 1 = normal, -1 = dicerminkan (refleksi)
let miring = false;   // efek kemiringan (shear)

function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
}

function draw() {
  background(200, 230, 255);
  gerakkan();

  push();
  translate(x, y);              // 1. Translasi (W, A, S, D)
  rotate(sudut);                // 2. Rotasi (R)
  scale(ukuran * cermin, ukuran); // 3. Skala (+, -) dan 4. Refleksi (X)
  if (miring) {
    shearX(-25);                // 5. Shear / kemiringan (H)
  }
  gambarPesawat();
  pop();

  tampilkanPetunjuk();
}

// Pesawat tampak samping, hanya dari segitiga dan persegi panjang
function gambarPesawat() {
  stroke(30);
  strokeWeight(2);

  // Sirip ekor (segitiga)
  fill(220, 50, 50);
  triangle(-70, -15, -70, -60, -35, -15);

  // Badan (persegi panjang)
  fill(240);
  rect(-70, -15, 130, 30);

  // Hidung (segitiga)
  fill(220, 50, 50);
  triangle(60, -15, 60, 15, 95, 0);

  // Jendela (persegi panjang)
  fill(80, 160, 230);
  rect(-30, -8, 12, 10);
  rect(-8, -8, 12, 10);
  rect(14, -8, 12, 10);
  rect(40, -10, 16, 12);

  // Sayap (segitiga)
  fill(50, 90, 200);
  triangle(-15, 8, 30, 8, -35, 55);
}

// W, A, S, D untuk bergerak dan R untuk berputar (bisa ditahan)
function gerakkan() {
  if (keyIsDown(87)) y -= 3;      // W = atas
  if (keyIsDown(65)) x -= 3;      // A = kiri
  if (keyIsDown(83)) y += 3;      // S = bawah
  if (keyIsDown(68)) x += 3;      // D = kanan
  if (keyIsDown(82)) sudut += 2;  // R = putar

  x = constrain(x, 0, width);
  y = constrain(y, 0, height);
}

// Tombol yang bereaksi satu kali setiap ditekan
function keyPressed() {
  if (key === '+' || key === '=') ukuran = min(ukuran + 0.1, 3);
  if (key === '-' || key === '_') ukuran = max(ukuran - 0.1, 0.3);
  if (key === 'x' || key === 'X') cermin *= -1;
  if (key === 'h' || key === 'H') miring = !miring;
}

function tampilkanPetunjuk() {
  noStroke();
  fill(0);
  textSize(14);
  text('W A S D : gerak    R : putar    + / - : besar/kecil', 10, 20);
  text('X : cermin horizontal    H : kemiringan', 10, 40);
}
