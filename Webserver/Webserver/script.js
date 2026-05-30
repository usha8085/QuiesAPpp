/* Image Slider */
var images = [
"https://scontent.fbho6-1.fna.fbcdn.net/v/t39.30808-6/484948231_3061121847368844_2736997168963082593_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=13d280&_nc_ohc=aKdd6jPwkPYQ7kNvwGElCGL&_nc_oc=AdpHT8t1PjEfRG_qYKFvtj5G0_Y45HFG2U3GkLP5a-mKnDTV9bB0q17FpftCJai7UFi-oU5QNNn25H2PuhbOlgIg&_nc_zt=23&_nc_ht=scontent.fbho6-1.fna&_nc_gid=c56qCtHq3z6NLH1dGE1HrA&_nc_ss=7b289&oh=00_Af5thsyKxFHrYeD8SaR4TP2ahKKKlS7PLrs4mMfzPHyVlQ&oe=69FD42F7",
"https://scontent.fbho6-1.fna.fbcdn.net/v/t39.30808-6/488255616_976045164710565_4459371903953953223_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_ohc=XGMuEXX1XScQ7kNvwEDmBXP&_nc_oc=Ado1PXZljaMXB-Hhu7wuA-bVOenBRc91mST9BSGUdcv7Z9Rz-AhI6bEDNofcYVLL-_RUjwmE9rAs0mAxteD57ggX&_nc_zt=23&_nc_ht=scontent.fbho6-1.fna&_nc_gid=dXOyfDZjHXwAGJlHB6ryGg&_nc_ss=7b289&oh=00_Af6mw2XyK60HXwo1emfjlqBd0YHHTTG51XTUKEn3HFclBg&oe=69FD4287",
"https://maalfreekaa.in/wp-content/uploads/2025/02/MFK-Play-And-Win-Prizes.png",
"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrY1rKadp0rek_cMiUdlsslnhMywOaNXMxoR4AYVXoKuM72eUvfYq5cOSoBVTDdiv1wJQHcfc8IIIrD1FPLv3vEIB14-M8ZTgNvnnS0vy-RzxlSNpy-3K_tnzbo4rDiKqT4gSDLqRL0huYMpyG8_n6CC89qoxkr-ntDYoldxihL4NOrJ_4s3ZllRfp/w640-h280/Lucky%20Wall%20Diwali%20Contest.png",
"https://m.media-amazon.com/images/I/71HuhxjS3iL._AC_.jpg"
];

var imgIndex = 0;
document.getElementById("slider").src = images[0];

setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    document.getElementById("slider").src = images[imgIndex];
}, 3000);


/* Quiz Data */
const quiz = [
    {
        q: "1.भारत का राष्ट्रीय पशु कौन है?",
        options: ["शेर", " हाथी", "बाघ", "घोड़ा"],
        answer: 0
    },
    {
        q: "2. 2 + 2 कितना होता है?",
        options: ["3", "5", "6", "4"],
        answer: 0
    },
    {
        q: "3. पृथ्वी का उपग्रह कौन है?",
        options: ["(A) मंगल", "(B) सूर्य", "(C)चंद्रमा", "(D) शुक्र"],
        answer: 1
    },
    {
        q: "4. हमारे शरीर में रक्त का रंग कैसा होता है?",
        options: ["(A) नीला", "(B) पीला", "(C) लाल", "(D) हरा"],
        answer: 0
    },
    {
        q: "5. भारत का राष्ट्रीय खेल कौन सा है?",
        options: ["(A)क्रिकेट", "(B) हॉकी", "(C) फुटबॉल", "(D) कबड्डी"],
        answer: 0
    }
];

let index = 0;
let score = 0;
let shareCounter = 0;

function loadQuestion() {
    let q = quiz[index];
    document.getElementById("question").innerText = q.q;

    let optBox = document.getElementById("options");
    optBox.innerHTML = "";

    q.options.forEach((opt, i) => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;

        div.onclick = () => {
            if (i === q.answer) {
                div.style.background = "green";
                score++;
                showConfetti();
            } else {
                div.style.background = "red";
            }

            setTimeout(() => {
                index++;
                if (index < quiz.length) {
                    loadQuestion();
                } else {
                    showResult();   // 👈 new function
                }
            }, 1000);
        };

        optBox.appendChild(div);
    });
}


/*  RESULT + SHARE SYSTEM */
function showResult() {
    document.querySelector(".quiz-container").innerHTML = `
        <div class="flowers"></div>

        <h2>🎉 Quiz Completed 🎉</h2>
        <h3>Score: ${score}/${quiz.length}</h3>

        <div id="shareBox">
            <p>📢 Result unlock करने के लिए 3 लोगों को WhatsApp पर share करो</p>
            <button onclick="shareWhatsApp()">Share on WhatsApp</button>
            <p id="shareCount">Shared: 0/3</p>
        </div>
    `;

     startCelebration(); //  start flowers
}


/*  WhatsApp Share */
function shareWhatsApp() {
    let text = encodeURIComponent("🔥 मैंने Quiz App पर quiz खेला 😎 तुम भी try करो!");
    let url = `https://wa.me/?text=${text}`;

    window.open(url, "_blank");

    shareCounter++;
    document.getElementById("shareCount").innerText = `Shared: ${shareCounter}/3`;

    if (shareCounter >= 3) {
        document.getElementById("shareBox").innerHTML =
            "<h3>✅ Thanks for sharing 🎉</h3><p>Result unlocked 🔓</p>";
    }
}


/*  Flower Animation */
function startCelebration() {
    const container = document.querySelector(".quiz-container");

    //  Flowers (कम quantity)
    for (let i = 0; i < 6; i++) {
        let flower = document.createElement("div");
        flower.className = "flower";
        flower.innerText = "🌸";

        flower.style.left = Math.random() * 100 + "%";
        flower.style.animationDuration = (4 + Math.random() * 3) + "s";
        flower.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(flower);
    }

    //  Light Confetti (dots)
    for (let i = 0; i < 15; i++) {
        let dot = document.createElement("div");
        dot.className = "confetti-dot";

        dot.style.left = Math.random() * 100 + "%";
        dot.style.background = `hsl(${Math.random()*360},70%,60%)`;
        dot.style.animationDuration = (3 + Math.random() * 3) + "s";
        dot.style.animationDelay = Math.random() * 2 + "s";

        container.appendChild(dot);
    }
}


/*  Confetti */
function showConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let balloons = [];

    for (let i = 0; i < 20; i++) {
        balloons.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 200,
            r: 15 + Math.random() * 10,
            color: `hsl(${Math.random()*360}, 80%, 60%)`,
            speed: 2 + Math.random() * 2
        });
    }

    function drawBalloon(b) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(b.x, b.y + b.r);
        ctx.lineTo(b.x, b.y + b.r + 30);
        ctx.strokeStyle = "#555";
        ctx.stroke();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        balloons.forEach(b => {
            b.y -= b.speed;
            b.x += Math.sin(b.y * 0.05);
            drawBalloon(b);
        });

        requestAnimationFrame(animate);
    }

    animate();

    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < 100; i++) {
            ctx.fillStyle = `hsl(${Math.random()*360},100%,50%)`;
            ctx.fillRect(
                Math.random()*canvas.width,
                Math.random()*canvas.height,
                5,
                5
            );
        }
    }, 2000);
}

loadQuestion();