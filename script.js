const TIME_LIMIT = 8; // 1問の制限時間（秒）

const baseQuestions = [
  {
    text: "心臓を押さえて苦しそうにしている人",
    correct: false,
    explanation:
      "意識があり、反応があります。呼吸もあります。\n\n" +
      "この時点では心停止ではありません。\n" +
      "AEDは『反応がなく、普段通りの呼吸がない』と判断された場合に使います。"
  },
  {
    text: "ボールが胸にぶつかり倒れ、反応も呼吸もない",
    correct: true,
    explanation:
      "胸への衝撃で起こる心臓震盪では心室細動になります。\n\n" +
      "反応がなく、普段通りの呼吸もない。\n" +
      "この条件がそろったとき、AEDを使用します。"
  },
  {
    text: "完全に心臓が止まっている（心静止）",
    correct: false,
    explanation:
      "心静止では電気ショックは効果がありません。\n\n" +
      "AEDは『ショック不要』という判断をさせるためにも使われます。"
  },
  {
    text: "溺れて意識も呼吸もない人",
    correct: false,
    explanation:
      "溺水では酸素不足が原因です。\n\n" +
      "まず人工呼吸を含む心肺蘇生が重要です。"
  },
  {
    text: "妊婦さんが心室細動を起こしている",
    correct: true,
    explanation:
      "妊婦でも心室細動ではAEDが必要です。\n\n" +
      "判断基準は『反応と呼吸』です。"
  }
];

let questions = [];
let current = 0;
let mistakes = {};
let timer = null;
let timeLeft = TIME_LIMIT;

const q = document.getElementById("question");
const result = document.getElementById("result");
const explanation = document.getElementById("explanation");
const nextBtn = document.getElementById("next");
const retryBtn = document.getElementById("retry");
const runner = document.getElementById("runner");

const timerEl = document.createElement("p");
timerEl.style.fontWeight = "bold";
timerEl.style.margin = "5px 0";
q.after(timerEl);

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startTimer() {
  clearInterval(timer);
  timeLeft = TIME_LIMIT;
  timerEl.textContent = `⏳ 残り ${timeLeft} 秒`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏳ 残り ${timeLeft} 秒`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      timeout();
    }
  }, 1000);
}

function timeout() {
  result.textContent = "時間切れ（判断できなかった）";
  explanation.textContent =
    "現場では、時間をかけすぎることもリスクになります。\n" +
    "反応と呼吸を素早く確認し、判断することが重要です。";

  document.body.classList.add("miss");
  const key = questions[current].text;
  mistakes[key] = (mistakes[key] || 0) + 1;

  nextBtn.style.display = "block";
}

function start() {
  questions = shuffle(baseQuestions);
  current = 0;
  mistakes = {};
  document.querySelector(".buttons").style.display = "flex";
  retryBtn.style.display = "none";
  load();
}

function load() {
  clearInterval(timer);
  document.body.classList.remove("miss");
  q.textContent = questions[current].text;
  result.textContent = "";
  explanation.textContent = "";
  nextBtn.style.display = "none";
  runner.style.right = "10px";
  runner.style.top = "80px";
  runner.style.transform = "rotate(0)";
  startTimer();
}

function answer(isAED) {
  clearInterval(timer);

  const correct = questions[current].correct;
  runner.style.right = "75%";
  runner.style.top = isAED ? "40px" : "130px";

  setTimeout(() => {
    if (isAED === correct) {
      result.textContent = "正解（判断できている）";
    } else {
      result.textContent = "不正解（判断を飛ばしている）";
      document.body.classList.add("miss");
      const key = questions[current].text;
      mistakes[key] = (mistakes[key] || 0) + 1;
      runner.style.transform = "rotate(-90deg)";
    }
    explanation.textContent = questions[current].explanation;
    nextBtn.style.display = "block";
  }, 700);
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    finish();
  } else {
    load();
  }
}

function finish() {
  clearInterval(timer);
  document.querySelector(".buttons").style.display = "none";
  nextBtn.style.display = "none";
  retryBtn.style.display = "block";
  timerEl.textContent = "";

  const worst = Object.entries(mistakes).sort((a, b) => b[1] - a[1])[0];
  q.textContent = worst
    ? `あなたが一番判断を迷った場面：\n「${worst[0]}」`
    : "すべて正しく判断できました。";

  explanation.textContent =
    "AEDは早さより『判断』です。\n" +
    "反応と呼吸を確認し、使う・使わないを決める力が救命につながります。";
}

function restart() {
  start();
}

start();
