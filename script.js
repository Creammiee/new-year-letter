// ================= CONFIG =================
const HONEY_NAME = "love";
const SECRET_PHRASE = "bossing";

// ================= LETTER MESSAGE =================
const MESSAGE_TEXT = `
Love,

As 2025 comes to an end and 2026 begins, I feel like this is the right moment to finally open my heart completely and let you see everything I’ve been feeling. Not just the words I’ve already told you, but the deeper emotions behind them—the ones I sometimes struggle to put into sentences because they feel bigger than language itself.

Before you, there were times when life felt quiet in the heaviest way. Not loud sadness, not chaos—just a stillness that felt like sitting in a void, waiting for something to change. I was moving forward, but without direction. In those moments, I prayed. Not with perfect words, not even knowing exactly what I was asking for. I just asked for light, for peace, for something real that would make life feel meaningful again.

And then I found you.

You became the light I’d been chasing without realizing it. Not the kind that overwhelms or rushes, but the kind that gently stays. When things felt dark, your presence made it easier to breathe. When days felt empty, you gave them warmth. You didn’t come into my life to fix everything instantly, yet somehow, everything started to feel lighter just because you were there.

What I feel for you goes deeper than attraction or excitement. Being with you makes me feel calm. Safe. Seen. You make me want to be softer, more patient, more present. Loving you feels different from how I imagined love would feel. I thought love would be loud, intense, or dramatic—but with you, it feels pure. Gentle. Honest. It feels like peace settling into my heart and telling me I’m finally where I’m supposed to be.

I love the way you exist in my thoughts even during the most ordinary moments. The way a simple message from you can change my mood. The way just thinking about you brings a quiet smile to my face. You make me care deeply, not out of fear of losing you, but out of genuine appreciation for who you are.

Happiness with you isn’t about big gestures or perfect moments. It’s in the small things—the quiet conversations, the laughter over nothing, the comfort of just existing together. Even silence feels safe with you. Even doing nothing feels like something when it’s with you. You make the simplest moments feel meaningful, and that’s something I never want to take for granted.

I honestly didn’t think love would still catch up to me this year. Yung akala ko hindi na hahabol sa 2025 yung love. I thought maybe that chapter had already passed, that maybe I was too late. But here we are, ending the year with something real and stepping into 2026 with hope. And that still amazes me.

As we move forward into this new year, I don’t want to rush what we have or place pressure on the future. What I want is something honest and steady. I want happiness that exists even through the ups and downs. I want patience when things get hard, understanding when we don’t always get things right, and the courage to keep choosing each other even on uncertain days.

I imagine 2026 as a year where we continue to grow at our own pace. More shared moments. More laughter. More understanding. A year where we protect what we’re building and allow it to unfold naturally. I don’t wish for perfection—I wish for something real, something safe, something we both feel at peace in.

And if this is the path ahead of me, I would gladly walk it. Slowly, sincerely, without hesitation. Because a future that includes you feels worth believing in. Choosing you doesn’t feel forced or uncertain—it feels natural, like something my heart already knows how to do.

As I leave 2025 behind, I carry gratitude. Gratitude for the lessons, for the timing, and for the way love found its way back to me through you. As 2026 begins, I carry hope. Hope for happiness even through the ups and downs, for growth, and for a future we allow to become something beautiful in its own time.

And Love… I want you to know this clearly, from the deepest part of me. I’m not going anywhere. I will never let you go. Hindi ka iiwan, hindi bibitaw, hindi susuko. Gang kasalan na ’to, Love—don’t worry. 😘 I’m here, choosing you, loving you, and holding you in my heart today, tomorrow, and every step forward.
`;

// ================= ELEMENTS =================
const status = document.getElementById("status");
const verify = document.getElementById("verify");
const message = document.getElementById("message");
const title = document.getElementById("title");
const error = document.getElementById("error");
const timer = document.getElementById("timer");

const verifyBtn = document.getElementById("verifyBtn");
const confirmBtn = document.getElementById("confirmBtn");
const nameInput = document.getElementById("nameInput");
const phraseInput = document.getElementById("phraseInput");

// ================= VERIFY FLOW =================
verifyBtn.onclick = () => {
    status.style.display = "none";
    verify.style.display = "block";
};

confirmBtn.onclick = () => {
    const name = nameInput.value.trim().toLowerCase();
    const pass = phraseInput.value.trim().toLowerCase();

    if (name === HONEY_NAME && pass === SECRET_PHRASE) {
        verify.style.display = "none";
        title.textContent = "💗 For You";
        startTimer(); // ⏱️ start countdown or open letter
    } else {
        error.textContent = "This page isn’t meant for you.";
    }
};

// ================= PH TIME =================
function getPHTime() {
    return new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" })
    );
}

// ================= TIMER (12 AM ONWARDS FIXED) =================
let countdownStarted = false;
let countdownInterval = null;

function startTimer() {
    if (countdownStarted) return;
    countdownStarted = true;

    const now = getPHTime();

    // 🎯 Target: Jan 1, 12:00 AM (current New Year)
    const target = new Date(
        now.getFullYear(),
        0, 1, 0, 0, 0
    );

    // ✅ If already 12:00 AM or later → open letter immediately
    if (now >= target) {
        timer.style.display = "none";
        title.textContent = "🎆 Happy New Year";
        showLetter();
        return;
    }

    // ⏱️ Before midnight → show countdown
    timer.style.display = "block";

    countdownInterval = setInterval(() => {
        const current = getPHTime();
        const diff = target - current;

        if (diff <= 0) {
            clearInterval(countdownInterval);
            timer.style.display = "none";
            title.textContent = "🎆 Happy New Year";
            showLetter();
            return;
        }

        const h = String(Math.floor(diff / 36e5)).padStart(2, "0");
        const m = String(Math.floor((diff / 6e4) % 60)).padStart(2, "0");
        const s = String(Math.floor((diff / 1e3) % 60)).padStart(2, "0");

        timer.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

// ================= SHOW LETTER =================
function showLetter() {
    message.textContent = MESSAGE_TEXT;
    message.style.display = "block";
    startPetalFireworks();
}

// 🌸 ================= ROSE PETALS =================
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});

class Petal {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 6 + 4;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = Math.random() * -2 - 1;
        this.rotation = Math.random() * Math.PI;
        this.opacity = 1;
        this.color = `hsl(${330 + Math.random() * 20}, 80%, 75%)`;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.03;
        this.rotation += 0.02;
        this.opacity -= 0.01;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

let petals = [];
let petalsStarted = false;

function startPetalFireworks() {
    if (petalsStarted) return;
    petalsStarted = true;

    setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.4;
        for (let i = 0; i < 24; i++) {
            petals.push(new Petal(x, y));
        }
    }, 900);

    animatePetals();
}

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals = petals.filter(p => p.opacity > 0);
    petals.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animatePetals);
}
