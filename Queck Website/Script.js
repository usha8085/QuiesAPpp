const questions = [
  {
    q: "HTML full form?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "None"],
    answer: 0
  },
  {
    q: "CSS use for?",
    options: ["Design", "Cooking", "Driving"],
    answer: 0
  },
  {
    q: "JS stands for?",
    options: ["JavaScript", "JavaSystem", "JustScript"],
    answer: 0
  } ,

  {
    q: "JS stands for?",
    options: ["JavaSc", "Jstem", "Script"],
    answer: 0
  } 


];

let index = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[index].q;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questions[index].options.forEach((opt, i) => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerText = opt;

    btn.onclick = () => {
      if (i === questions[index].answer) {
        score++;
      }
      nextQuestion();
    };

    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz-box").innerHTML =
      "<h2>Quiz Finished 🎉</h2><p>Score: " + score + "</p>";
  }

  document.getElementById("score").innerText = "Score: " + score;
}

loadQuestion();