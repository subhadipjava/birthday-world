import * as THREE from 'three';

// =====================================
// 1. PERSONALIZATION
// =====================================

const FRIEND_NAME = "Hanumanji";

// =====================================
// 2. THREE.JS SCENE SETUP
// =====================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x08051a);
scene.fog = new THREE.FogExp2(0x08051a, 0.025);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 1.5, 8);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

document.getElementById("scene-container")
  .appendChild(renderer.domElement);

// =====================================
// 3. LIGHTING
// =====================================

const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
scene.add(ambientLight);

const moonLight = new THREE.DirectionalLight(0xd8b5ff, 2);
moonLight.position.set(4, 7, 5);
moonLight.castShadow = true;
scene.add(moonLight);

const purpleLight = new THREE.PointLight(0x9b4dff, 35, 15);
purpleLight.position.set(-3, 2, 3);
scene.add(purpleLight);

const goldLight = new THREE.PointLight(0xffc76b, 25, 12);
goldLight.position.set(3, 2, -2);
scene.add(goldLight);

// =====================================
// 4. FLOOR
// =====================================

const floorGeometry = new THREE.CircleGeometry(200, 64);

const floorMaterial = new THREE.MeshStandardMaterial({
  color: 0x100a27,
  roughness: 0.8,
  metalness: 0.1
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.1;
floor.receiveShadow = true;
scene.add(floor);

// =====================================
// 5. MAGICAL STARS
// =====================================

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 1400; i++) {
  starPositions.push(
    (Math.random() - 0.5) * 45,
    Math.random() * 22 - 2,
    (Math.random() - 0.5) * 40
  );
}

starGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.055,
  transparent: true,
  opacity: 0.8
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// =====================================
// 6. GIFT BOX
// =====================================

const giftGroup = new THREE.Group();
scene.add(giftGroup);

function createGift() {

  const boxMaterial = new THREE.MeshStandardMaterial({
    color: 0x8b39ce,
    roughness: 0.3,
    metalness: 0.25
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd36b,
    metalness: 0.75,
    roughness: 0.2
  });

  const box = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.4, 1.9),
    boxMaterial
  );

  box.position.y = 0;
  box.castShadow = true;
  giftGroup.add(box);

  const ribbon1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.42, 1.94),
    goldMaterial
  );

  giftGroup.add(ribbon1);

  const ribbon2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.94, 1.42, 0.3),
    goldMaterial
  );

  giftGroup.add(ribbon2);

  const lidGroup = new THREE.Group();

  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.28, 2.05),
    boxMaterial
  );

  lid.castShadow = true;
  lidGroup.add(lid);

  const lidRibbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.3, 2.08),
    goldMaterial
  );

  lidGroup.add(lidRibbon);

  for (let side of [-1, 1]) {

    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.055, 10, 24),
      goldMaterial
    );

    bow.position.set(side * 0.2, 0.3, 0);
    bow.rotation.y = side * 0.4;
    bow.scale.set(1.1, 0.7, 0.7);

    lidGroup.add(bow);
  }

  lidGroup.position.y = 0.85;
  giftGroup.add(lidGroup);

  giftGroup.userData.lid = lidGroup;
  giftGroup.position.y = 0.2;
}

createGift();

const WELCOME_GIFT_X = -4.2;
const WELCOME_GIFT_SCALE = 0.85;

giftGroup.position.set(WELCOME_GIFT_X, 0.2, 0);

giftGroup.scale.set(
  WELCOME_GIFT_SCALE,
  WELCOME_GIFT_SCALE,
  WELCOME_GIFT_SCALE
);

// =====================================
// 7. CREATE 3D CAKE
// =====================================

const cakeGroup = new THREE.Group();
scene.add(cakeGroup);
cakeGroup.visible = false;

function createCake() {

  const cakeMaterial = new THREE.MeshStandardMaterial({
    color: 0xe98bbd,
    roughness: 0.3
  });

  const creamMaterial = new THREE.MeshStandardMaterial({
    color: 0xfff0f5,
    roughness: 0.25
  });

  const strawberryMaterial = new THREE.MeshStandardMaterial({
    color: 0xe92950,
    roughness: 0.3
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xffcc66,
    metalness: 0.75,
    roughness: 0.2
  });

  // Golden cake plate

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.8, 1.85, 0.12, 64),
    goldMaterial
  );

  plate.position.y = -0.65;
  cakeGroup.add(plate);

  // Bottom cake layer

  const bottom = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 0.55, 64),
    cakeMaterial
  );

  bottom.position.y = -0.25;
  bottom.castShadow = true;
  cakeGroup.add(bottom);

  // Bottom cream layer

  const bottomCream = new THREE.Mesh(
    new THREE.CylinderGeometry(1.52, 1.52, 0.12, 64),
    creamMaterial
  );

  bottomCream.position.y = 0.09;
  cakeGroup.add(bottomCream);

  // Upper cake layer

  const upper = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.05, 0.5, 64),
    creamMaterial
  );

  upper.position.y = 0.4;
  upper.castShadow = true;
  cakeGroup.add(upper);

  // Pink frosting

  const frosting = new THREE.Mesh(
    new THREE.CylinderGeometry(1.09, 1.09, 0.13, 64),
    cakeMaterial
  );

  frosting.position.y = 0.69;
  cakeGroup.add(frosting);

  // Cream decorations

  for (let i = 0; i < 16; i++) {

    const angle = (i / 16) * Math.PI * 2;

    const cream = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 16),
      creamMaterial
    );

    cream.position.set(
      Math.cos(angle) * 1.15,
      0.17,
      Math.sin(angle) * 1.15
    );

    cakeGroup.add(cream);
  }

  // Strawberries

  for (let i = 0; i < 8; i++) {

    const angle = (i / 8) * Math.PI * 2;

    const strawberry = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 20, 20),
      strawberryMaterial
    );

    strawberry.scale.set(0.85, 1.2, 0.85);

    strawberry.position.set(
      Math.cos(angle) * 0.78,
      0.82,
      Math.sin(angle) * 0.78
    );

    cakeGroup.add(strawberry);

    const leaf = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.16, 6),
      new THREE.MeshStandardMaterial({
        color: 0x4cbd70
      })
    );

    leaf.position.set(
      strawberry.position.x,
      1.03,
      strawberry.position.z
    );

    cakeGroup.add(leaf);
  }

  // Five birthday candles

  const candleMaterial = new THREE.MeshStandardMaterial({
    color: 0xffd77a,
    roughness: 0.3
  });

  const flameMaterial = new THREE.MeshBasicMaterial({
    color: 0xffa329
  });

  for (let i = 0; i < 5; i++) {

    const x = (i - 2) * 0.35;

    const candle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.42, 16),
      candleMaterial
    );

    candle.position.set(x, 0.96, 0);
    cakeGroup.add(candle);

    const flame = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 16),
      flameMaterial
    );

    flame.position.set(x, 1.22, 0);
    flame.scale.set(0.7, 1.5, 0.7);
    flame.userData.isFlame = true;

    cakeGroup.add(flame);

    const glow = new THREE.PointLight(0xffa329, 2, 2);

    glow.position.copy(flame.position);
    glow.userData.isFlame = true;

    cakeGroup.add(glow);
  }

  // Magical cake glow

  const purpleGlow = new THREE.PointLight(0x9b4dff, 3, 7);
  purpleGlow.position.set(0, 0.5, 1.5);
  cakeGroup.add(purpleGlow);

  const goldenGlow = new THREE.PointLight(0xffb347, 2, 5);
  goldenGlow.position.set(0, 1.5, 0.5);
  cakeGroup.add(goldenGlow);

  // Glowing magical ring

  const magicalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.9, 0.035, 16, 100),
    new THREE.MeshBasicMaterial({
      color: 0xb76aff,
      transparent: true,
      opacity: 0.8
    })
  );

  magicalRing.rotation.x = Math.PI / 2;
  magicalRing.position.y = -0.55;

  cakeGroup.add(magicalRing);
}

createCake();

cakeGroup.position.set(0, -0.15, 0);
cakeGroup.scale.set(1, 1, 1);
cakeGroup.rotation.set(0, 0, 0);

// =====================================
// 8. FLOATING BALLOONS
// =====================================

const balloons = [];

function createBalloons() {

  const colors = [
    0xd68bff,
    0xff9bd5,
    0xffd17b,
    0x82d8ff
  ];

  for (let i = 0; i < 12; i++) {

    const material = new THREE.MeshStandardMaterial({
      color: colors[i % colors.length],
      roughness: 0.25,
      metalness: 0.1
    });

    const balloon = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 24, 24),
      material
    );

    balloon.scale.set(0.8, 1.15, 0.8);

    balloon.position.set(
      (Math.random() - 0.5) * 12,
      Math.random() * 5 - 1,
      (Math.random() - 0.5) * 5
    );

    scene.add(balloon);

    balloons.push({
      mesh: balloon,
      speed: 0.4 + Math.random() * 0.5
    });
  }
}

createBalloons();

// =====================================
// MAGICAL GIFT SPARKLES
// =====================================

const giftSparkles = [];

function createGiftSparkles() {

  const colors = [
    0xffd76b,
    0xd58aff,
    0xffffff,
    0xff8bd8
  ];

  for (let i = 0; i < 90; i++) {

    const material = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      transparent: true
    });

    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 8),
      material
    );

    particle.position.set(
      giftGroup.position.x + (Math.random() - 0.5) * 0.5,
      giftGroup.position.y + 0.5,
      giftGroup.position.z
    );

    particle.userData.velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 0.12,
      Math.random() * 0.15 + 0.03,
      (Math.random() - 0.5) * 0.12
    );

    particle.userData.life = 1.5;

    scene.add(particle);
    giftSparkles.push(particle);
  }
}

// =====================================
// 9. FIREWORK PARTICLES
// =====================================

const fireworks = [];

function createFirework() {

  const colors = [
    0xffcc66,
    0xff77d5,
    0xb68cff,
    0x65eaff
  ];

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  const group = new THREE.Group();

  const centerX = (Math.random() - 0.5) * 12;
  const centerY = Math.random() * 5 + 1;
  const centerZ = -2;

  for (let i = 0; i < 65; i++) {

    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 8),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true
      })
    );

    particle.position.set(centerX, centerY, centerZ);

    const direction = new THREE.Vector3(
      Math.random() - 0.5,
      Math.random() - 0.5,
      Math.random() - 0.5
    ).normalize();

    particle.userData.velocity = direction.multiplyScalar(
      1.5 + Math.random() * 3
    );

    group.add(particle);
  }

  scene.add(group);

  fireworks.push({
    group,
    life: 1.5
  });
}

// =====================================
// 10. SCREEN MANAGEMENT
// =====================================

const screens = document.querySelectorAll(".screen");

function showScreen(id) {

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

// Personalize text

document.getElementById("friendName").textContent = FRIEND_NAME;
document.getElementById("finalName").textContent = FRIEND_NAME;

// =====================================
// 11. BIRTHDAY WORLD AUDIO SYSTEM
// =====================================

// IMPORTANT: GitHub audio folder paths

const backgroundMusic = new Audio("./audio/birthday-music.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;

// Sound effects

const giftSound = new Audio("./audio/gift-open.mp3");
const candleSound = new Audio("./audio/candle-blow.mp3");
const fireworksSound = new Audio("./audio/fireworks.mp3");

giftSound.volume = 0.7;
candleSound.volume = 0.7;
fireworksSound.volume = 0.65;

// Play sound safely

function playSound(audio) {

  audio.currentTime = 0;

  audio.play().catch(error => {
    console.log("Audio playback unavailable:", error);
  });
}

// Music control

let musicPlaying = false;

const musicToggle = document.getElementById("musicToggle");

async function toggleMusic() {

  if (!musicPlaying) {

    try {

      await backgroundMusic.play();

      musicPlaying = true;
      musicToggle.textContent = "♫ Music: ON";

    } catch (error) {

      console.log("Music could not start:", error);
      musicToggle.textContent = "♫ Music: OFF";
    }

  } else {

    backgroundMusic.pause();

    musicPlaying = false;
    musicToggle.textContent = "♫ Music: OFF";
  }
}

musicToggle.addEventListener("click", toggleMusic);

// =====================================
// 12. BUTTON INTERACTIONS
// =====================================

let currentStage = 0;

// -------------------------------------
// START BUTTON
// -------------------------------------

document.getElementById("startBtn").addEventListener("click", () => {

  if (!musicPlaying) {
    toggleMusic();
  }

  currentStage = 1;

  gsap.to(giftGroup.position, {
    x: 0,
    duration: 1.2,
    ease: "power2.out"
  });

  gsap.to(giftGroup.scale, {
    x: 1,
    y: 1,
    z: 1,
    duration: 1.2,
    ease: "power2.out"
  });

  showScreen("giftScreen");

  gsap.to(camera.position, {
    x: 0,
    y: 2.5,
    z: 7,
    duration: 2,
    ease: "power2.out"
  });
});

// -------------------------------------
// OPEN GIFT BUTTON
// -------------------------------------

document.getElementById("openGiftBtn").addEventListener("click", () => {

  if (currentStage !== 1) return;

  currentStage = 2;

  playSound(giftSound);

  createGiftSparkles();

  const giftGlow = new THREE.PointLight(0xc477ff, 0, 8);

  giftGlow.position.copy(giftGroup.position);
  giftGlow.position.y += 1;

  scene.add(giftGlow);

  gsap.to(giftGlow, {
    intensity: 35,
    duration: 0.4,
    yoyo: true,
    repeat: 1,
    onComplete: () => scene.remove(giftGlow)
  });

  const lid = giftGroup.userData.lid;

  gsap.to(lid.rotation, {
    x: -1.8,
    z: -0.6,
    duration: 1.2,
    ease: "back.out(1.7)"
  });

  gsap.to(lid.position, {
    y: 2.8,
    duration: 1.3,
    ease: "power2.out"
  });

  gsap.to(giftGroup.scale, {
    x: 0.7,
    y: 0.7,
    z: 0.7,
    duration: 1.2,
    ease: "power2.inOut"
  });

  setTimeout(() => {

    giftGroup.visible = false;
    cakeGroup.visible = true;

    gsap.from(cakeGroup.scale, {
      x: 0.1,
      y: 0.1,
      z: 0.1,
      duration: 1.5,
      ease: "elastic.out(1,0.5)"
    });

    showScreen("cakeScreen");

  }, 1600);
});

// -------------------------------------
// BLOW CANDLES BUTTON
// -------------------------------------

document.getElementById("blowBtn").addEventListener("click", () => {

  if (currentStage !== 2) return;

  currentStage = 3;

  playSound(candleSound);

  cakeGroup.children.forEach(child => {

    if (child.userData.isFlame) {

      gsap.to(child.scale, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.3
      });

      child.visible = false;
    }
  });

  for (let i = 0; i < 4; i++) {
    setTimeout(createFirework, i * 350);
  }

  setTimeout(() => {
    showScreen("memoryScreen");
  }, 1500);
});

// -------------------------------------
// MESSAGE BUTTON
// -------------------------------------

document.getElementById("messageBtn").addEventListener("click", () => {

  if (currentStage !== 3) return;

  currentStage = 4;
  showScreen("messageScreen");
});

// -------------------------------------
// FINAL CELEBRATION BUTTON
// -------------------------------------

document.getElementById("finalBtn").addEventListener("click", () => {

  if (currentStage !== 4) return;

  currentStage = 5;

  playSound(fireworksSound);

  showScreen("finalScreen");

  for (let i = 0; i < 15; i++) {

    setTimeout(() => {
      createFirework();
    }, i * 250);
  }
});

// -------------------------------------
// REPLAY BUTTON
// -------------------------------------

document.getElementById("replayBtn").addEventListener("click", () => {

  currentStage = 0;

  // Reset gift

  giftGroup.visible = true;

  giftGroup.position.set(
    WELCOME_GIFT_X,
    0.2,
    0
  );

  giftGroup.scale.set(
    WELCOME_GIFT_SCALE,
    WELCOME_GIFT_SCALE,
    WELCOME_GIFT_SCALE
  );

  giftGroup.rotation.set(0, 0, 0);

  // Reset gift lid

  const lid = giftGroup.userData.lid;

  lid.position.set(0, 0.85, 0);
  lid.rotation.set(0, 0, 0);

  // Reset cake

  cakeGroup.visible = false;

  cakeGroup.position.set(0, -0.15, 0);
  cakeGroup.rotation.set(0, 0, 0);
  cakeGroup.scale.set(1, 1, 1);

  // Reset candles

  cakeGroup.children.forEach(child => {

    if (child.userData.isFlame) {

      child.visible = true;

      if (child.isLight) {
        child.intensity = 2;
      } else {
        child.scale.set(0.7, 1.5, 0.7);
        child.rotation.set(0, 0, 0);
      }
    }
  });

  // Clear fireworks

  fireworks.forEach(item => {
    scene.remove(item.group);
  });

  fireworks.length = 0;

  // Clear gift sparkles

  giftSparkles.forEach(particle => {
    scene.remove(particle);
    particle.geometry.dispose();
    particle.material.dispose();
  });

  giftSparkles.length = 0;

  // Return to welcome page

  showScreen("welcome");

  camera.position.set(0, 1.5, 8);
  camera.lookAt(0, 0, 0);
});

// =====================================
// 13. ANIMATION LOOP
// =====================================

const clock = new THREE.Clock();

function animate() {

  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  // Rotate stars

  stars.rotation.y = elapsed * 0.015;

  // Gift floating animation

  if (giftGroup.visible && currentStage <= 1) {

    giftGroup.position.y =
      0.2 + Math.sin(elapsed * 1.5) * 0.12;

    giftGroup.rotation.y =
      Math.sin(elapsed * 0.4) * 0.15;
  }

  // Cake floating animation

  if (cakeGroup.visible) {

    cakeGroup.position.x = 0;

    cakeGroup.position.y =
      -0.15 + Math.sin(elapsed * 1.5) * 0.06;

    cakeGroup.position.z = 0;

    cakeGroup.rotation.y =
      Math.sin(elapsed * 0.4) * 0.04;
  }

  // Balloon movement

  balloons.forEach(balloon => {

    balloon.mesh.position.y += balloon.speed * 0.006;

    if (balloon.mesh.position.y > 8) {
      balloon.mesh.position.y = -2;
    }
  });

  // Gift sparkle animation

  for (let i = giftSparkles.length - 1; i >= 0; i--) {

    const particle = giftSparkles[i];

    particle.position.add(particle.userData.velocity);

    particle.userData.life -= 0.016;

    particle.material.opacity = Math.max(
      0,
      particle.userData.life / 1.5
    );

    particle.scale.multiplyScalar(0.99);

    if (particle.userData.life <= 0) {

      scene.remove(particle);
      particle.geometry.dispose();
      particle.material.dispose();

      giftSparkles.splice(i, 1);
    }
  }

  // Firework animation

  for (let i = fireworks.length - 1; i >= 0; i--) {

    const item = fireworks[i];

    item.life -= 0.016;

    item.group.children.forEach(particle => {

      particle.position.addScaledVector(
        particle.userData.velocity,
        0.016
      );

      particle.userData.velocity.y -= 0.025;

      particle.material.opacity = Math.max(
        0,
        item.life / 1.5
      );

      particle.material.transparent = true;
    });

    if (item.life <= 0) {

      scene.remove(item.group);

      item.group.traverse(object => {

        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });

      fireworks.splice(i, 1);
    }
  }

  // Magical candle flame animation

  cakeGroup.children.forEach(child => {

    if (child.userData.isFlame && child.isLight) {

      child.intensity =
        1.8 + Math.sin(elapsed * 12 + child.position.x * 5) * 0.5;
    }

    if (child.userData.isFlame && !child.isLight && child.visible) {

      const flicker = Math.sin(
        elapsed * 15 + child.position.x * 8
      );

      child.scale.x = 0.7 + flicker * 0.08;
      child.scale.y = 1.5 + flicker * 0.15;
      child.scale.z = 0.7 + flicker * 0.08;

      child.rotation.z =
        Math.sin(elapsed * 10 + child.position.x * 4) * 0.08;
    }
  });

  renderer.render(scene, camera);
}

animate();

// =====================================
// 14. RESPONSIVE WINDOW
// =====================================

window.addEventListener("resize", () => {

  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );
});

// =====================================
// 15. FINISH LOADING
// =====================================

window.addEventListener("load", () => {

  const loading = document.getElementById("loading");

  loading.style.opacity = "0";

  setTimeout(() => {
    loading.style.display = "none";
  }, 600);
});