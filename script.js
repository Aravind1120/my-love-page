/* =========================
   🌌 STAR BACKGROUND
========================= */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        alpha: Math.random(),
        speed: Math.random() * 0.5
    });
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
        star.y += star.speed;
        if (star.y > canvas.height) star.y = 0;
    });
    requestAnimationFrame(drawStars);
}
drawStars();

/* =========================
   💖 FLOATING HEARTS
========================= */

function floatingHearts() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.opacity = Math.random();
    heart.style.transition = "4s linear";
    document.body.appendChild(heart);

    setTimeout(() => heart.style.top = "-10vh", 100);
    setTimeout(() => heart.remove(), 4000);
}

setInterval(floatingHearts, 900);

/* =========================
   💌 INTRO TYPING
========================= */

const text = "I made something special just for you...💗🧿";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    }
}
typeEffect();

/* =========================
   💘 BUTTON LOGIC
========================= */

let noClickCount = 0;

function startLove() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("main").classList.remove("hidden");
}

function moveButton() {
    const button = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");

    const messages = [
        "Really? 😢",
         "Realllyyy??? 😭", 
         "You don't love me? 🥺", 
         "I'm not leaving you 😤",
          "Click YES already 😭❤️", 
          "Stop playing 😡💖",
        "Just press YES already 😤💖"
    ];

    button.innerText = messages[noClickCount % messages.length];
    noClickCount++;

    button.style.position = "absolute";
    button.style.left = Math.random() * 80 + "%";
    button.style.top = Math.random() * 60 + "%";

    let currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 2) + "px";
}

/* =========================
   💎 YES PAGE
========================= */

function renderYesPage() {
    document.getElementById("app").innerHTML = `
        <div class="center">
            <h1>You Said YES!!! 😍💖</h1>
            <div class="ring">💍</div>
            <p>You chose me… and that means everything ❤️</p>
            <p>
            From this day forward, you're stuck with me forever 😌❤️ <br><br>
                I promise to love you, annoy you, support you, protect you, 
                and build a beautiful future together.
                </p>

            <button onclick="unlockLetter()">Read My Heart 💌</button>
            <button onclick="startGame()">Play With My Heart 🎮</button>
            <button onclick="gentleGoodbye()">Stay In My Heart 🌙</button>
        </div>
    `;
}

function sayYes() {
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
    });

    setTimeout(renderYesPage, 800);
}

/* =========================
   💌 LOVE LETTER
========================= */

function unlockLetter() {
    document.getElementById("app").innerHTML = `
        <div class="center" style="max-width:750px;margin:auto;">
            <h1>💌 A Letter From My Soul 💌</h1>
            <p style="font-size:20px; line-height:1.8;">

                My love ❤️,<br><br>

                If I could gather every star in this sky 🌌✨, they still wouldn’t shine as brightly as your smile when you look at me. Your smile genuinely makes my whole day better.<br><br>

                From the moment you came into my life, everything became brighter. 
                You are my peace, my chaos, my happiness, and my favorite person.  

                I promise to stand by you when life gets hard,
                laugh with you when life gets silly,
                and love you harder every single day.  

                You are my today and all of my tomorrows. ❤️  

                Forever yours.<br><br>

                You are my best friend 🥰.  
                My safe place 🏡.  
                My forever. ❤️♾️<br><br>

                And I promise… I’ll keep choosing you. Always.
            </p>

            <button onclick="renderYesPage()">Back To Our Forever 💖</button>
        </div>
    `;
}

/* =========================
   🎮 MINI GAME
========================= */

function startGame() {

    document.getElementById("app").innerHTML = `
        <div class="center">
            <h1>Catch The Hearts 💖</h1>
            <p>Score 10 and you officially own my heart 😌</p>
            <h2 id="score">Score: 0</h2>
            <div id="gameArea"></div>
        </div>
    `;

    let score = 0;
    const gameArea = document.getElementById("gameArea");

    function createHeart() {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "absolute";
        heart.style.fontSize = "30px";
        heart.style.left = Math.random() * 90 + "%";
        heart.style.top = "0px";
        gameArea.appendChild(heart);

        let fall = setInterval(() => {
            heart.style.top = heart.offsetTop + 5 + "px";
            if (heart.offsetTop > 350) {
                heart.remove();
                clearInterval(fall);
            }
        }, 30);

        heart.onclick = () => {
            score++;
            document.getElementById("score").innerText = "Score: " + score;
            heart.remove();
            clearInterval(fall);

            if (score >= 10) {
                setTimeout(() => {
                    alert("You won my heart forever 💖💍");
                    renderYesPage();
                }, 400);
            }
        };
    }

    const interval = setInterval(createHeart, 800);

    const observer = new MutationObserver(() => {
        clearInterval(interval);
    });

    observer.observe(document.getElementById("app"), { childList: true });
}

/* =========================
   🌙 DRIFT PAGE
========================= */

function gentleGoodbye() {
    document.getElementById("app").innerHTML = `
        <div class="center">
            <h1>Wherever You Go… 💖</h1>
            <p style="font-size:20px; line-height:1.8; max-width:750px;margin:auto;">

                Just remember, my heart is always yours.  
                This little universe will be waiting for you 🌌
            </p>

            <button onclick="returnToStart()">Come Back To Me 💕</button>
        </div>
    `;
}

function returnToStart() {
    location.reload();
}
