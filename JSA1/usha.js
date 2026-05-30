/* Image Slider */
var images = [
"https://static.vecteezy.com/system/resources/thumbnails/073/835/069/small/colorful-wrapped-surprise-gifts-with-bows-for-celebration-photo.jpg",
"https://images.unsplash.com/photo-1563686352912-220d4148f1cb",
"https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
"https://images.unsplash.com/photo-1601654253194-260e0b6984f9",
"https://images.unsplash.com/photo-1550948390-6eb7fa773072"
];

var imgIndex = 0;
document.getElementById("slider").src = images[0];

setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    document.getElementById("slider").src = images[imgIndex];
}, 5000); // 5 sec


/* Quiz Data */
const quiz = [
    {
        q: "1.मध्य प्रदेश की राजधानी कहाँ है?",
        options: ["भोपाल", "इंदौर", "जबलपुर", "ग्वालियर"],
        answer: 0
    },
    {
        q: "2.भारत की राजधानी कहाँ है?",
        options: ["मुंबई", "नई दिल्ली", "कोलकाता", "चेन्नई"],
        answer: 1
    },
    {
        q: "3.ताजमहल कहाँ स्थित है?",
        options: ["आगरा", "दिल्ली", "जयपुर", "लखनऊ"],
        answer: 0
    },
    {
        q: "4.सूरज किस समय निकलता है?",
        options: ["सुबह", "रात", "दोपहर", "शाम"],
        answer: 0
    },
    {
        q: "5.हम किससे पढ़ते हैं?",
        options: ["किताब", "खाना", "कपड़ा", "पानी"],
        answer: 0
    }
];

let index = 0;
let score = 0;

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
                    document.querySelector(".quiz-container").innerHTML =
                        `<h2>🎉 Quiz Completed 🎉</h2>
                         <h3>Score: ${score}/${quiz.length}</h3>`;
                }
            }, 1000);
        };

        optBox.appendChild(div);
    });
}


/* Confetti */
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
    }, 2000);
}

loadQuestion();