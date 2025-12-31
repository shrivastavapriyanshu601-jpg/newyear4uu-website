// PAGE SWITCH
document.getElementById("enter").onclick = () => {
  document.getElementById("home").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
};

// CANVAS
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

class Rocket {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.speed = Math.random() * 4 + 6;
    this.exploded = false;
    this.particles = [];
  }

  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      if (this.y < canvas.height / 2) this.explode();
    } else {
      this.particles.forEach(p => p.update());
    }
  }

  draw() {
    if (!this.exploded) {
      ctx.fillStyle = "white";
      ctx.fillRect(this.x, this.y, 2, 10);
    } else {
      this.particles.forEach(p => p.draw());
    }
  }

  explode() {
    this.exploded = true;
    for (let i = 0; i < 40; i++) {
      this.particles.push(new Particle(this.x, this.y));
    }
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6;
    this.life = 60;
    this.color = `hsl(${Math.random() * 360},100%,60%)`;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, 3, 3);
  }
}

let rockets = [];

setInterval(() => rockets.push(new Rocket()), 900);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  rockets.forEach(r => {
    r.update();
    r.draw();
  });
  rockets = rockets.filter(r => !r.exploded || r.particles.some(p => p.life > 0));
  requestAnimationFrame(animate);
}
animate();

// CAT INTERACTION
const vibes = [
  "Soft but dangerous 💗",
  "Main character energy ✨",
  "Unbothered. Thriving. 😌"
];

document.querySelectorAll(".sticker").forEach(sticker => {
  sticker.onclick = () => {
    document.getElementById("vibe").innerText =
      vibes[Math.floor(Math.random() * vibes.length)];
  };
});
