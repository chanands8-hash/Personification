const worlds = [
  {
    id: "nature-park",
    name: "自然村",
    intro: "一起去自然村，找出把大自然寫得像人一樣的句子！",
    questions: [
      {
        subject: "太陽",
        prompt: "下面哪一句是擬人法？",
        answer: "太陽公公露出笑臉。",
        sentence: "太陽公公露出笑臉。",
        explain: "「露出笑臉」是人會有的表情，所以這是擬人法。",
        imageUrl: "assets/sun-smile.png",
        options: [
          { text: "太陽公公露出笑臉。" },
          { text: "太陽很光。" },
          { text: "天空有太陽。" }
        ]
      },
      {
        subject: "月亮",
        prompt: "下面哪一句是擬人法？",
        answer: "月亮姐姐悄悄看着大地。",
        sentence: "月亮姐姐悄悄看着大地。",
        explain: "「看着」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/moon-look.png",
        options: [
          { text: "月亮姐姐悄悄看着大地。" },
          { text: "月亮在天上。" },
          { text: "月亮是圓的。" }
        ]
      },
      {
        subject: "白雲",
        prompt: "下面哪一句是擬人法？",
        answer: "白雲在天空慢慢散步。",
        sentence: "白雲在天空慢慢散步。",
        explain: "「散步」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/cloud-walk.png",
        options: [
          { text: "白雲在天空慢慢散步。" },
          { text: "白雲很白。" },
          { text: "天空有白雲。" }
        ]
      },
      {
        subject: "風",
        prompt: "下面哪一句是擬人法？",
        answer: "風兒在耳邊輕輕唱歌。",
        sentence: "風兒在耳邊輕輕唱歌。",
        explain: "「唱歌」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/wind-sing.png",
        options: [
          { text: "風兒在耳邊輕輕唱歌。" },
          { text: "今天有風。" },
          { text: "風很涼快。" }
        ]
      },
      {
        subject: "小雨",
        prompt: "下面哪一句是擬人法？",
        answer: "小雨點在窗上跳舞。",
        sentence: "小雨點在窗上跳舞。",
        explain: "「跳舞」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/rain-dance.png",
        options: [
          { text: "小雨點在窗上跳舞。" },
          { text: "下雨了。" },
          { text: "雨點落下來。" }
        ]
      },
      {
        subject: "星星",
        prompt: "下面哪一句是擬人法？",
        answer: "星星在夜空眨眼睛。",
        sentence: "星星在夜空眨眼睛。",
        explain: "「眨眼睛」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/star-blink.png",
        options: [
          { text: "星星在夜空眨眼睛。" },
          { text: "星星很小。" },
          { text: "天空有星星。" }
        ]
      },
      {
        subject: "花朵",
        prompt: "下面哪一句是擬人法？",
        answer: "花兒向大家點頭。",
        sentence: "花兒向大家點頭。",
        explain: "「點頭」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/flower-nod.png",
        options: [
          { text: "花兒向大家點頭。" },
          { text: "花是紅色的。" },
          { text: "花開了。" }
        ]
      },
      {
        subject: "大樹",
        prompt: "下面哪一句是擬人法？",
        answer: "大樹張開手臂迎接小鳥。",
        sentence: "大樹張開手臂迎接小鳥。",
        explain: "「張開手臂」和「迎接」都像人的動作，所以這是擬人法。",
        imageUrl: "assets/tree-arms.png",
        options: [
          { text: "大樹張開手臂迎接小鳥。" },
          { text: "樹很高。" },
          { text: "樹上有葉子。" }
        ]
      },
      {
        subject: "小草",
        prompt: "下面哪一句是擬人法？",
        answer: "小草從泥土裡探出頭來。",
        sentence: "小草從泥土裡探出頭來。",
        explain: "「探出頭來」像人伸頭看的樣子，所以這是擬人法。",
        imageUrl: "assets/grass-lookout.png",
        options: [
          { text: "小草從泥土裡探出頭來。" },
          { text: "草是綠色的。" },
          { text: "地上有草。" }
        ]
      },
      {
        subject: "浪花",
        prompt: "下面哪一句是擬人法？",
        answer: "浪花笑着跑上沙灘。",
        sentence: "浪花笑着跑上沙灘。",
        explain: "「笑着跑」是人的動作和表情，所以這是擬人法。",
        imageUrl: "assets/wave-run.png",
        options: [
          { text: "浪花笑着跑上沙灘。" },
          { text: "海邊有浪花。" },
          { text: "浪花是白色的。" }
        ]
      }
    ]
  },
  {
    id: "animal-town",
    name: "動物城",
    intro: "走進動物城，找出把動物寫得像人一樣的句子！",
    questions: [
      {
        subject: "小鳥",
        prompt: "下面哪一句是擬人法？",
        answer: "小鳥站在樹上開演唱會。",
        sentence: "小鳥站在樹上開演唱會。",
        explain: "「開演唱會」是人會做的事情，所以這是擬人法。",
        imageUrl: "assets/bird-sing.png",
        options: [
          { text: "小鳥站在樹上開演唱會。" },
          { text: "小鳥會飛。" },
          { text: "樹上有小鳥。" }
        ]
      },
      {
        subject: "小貓",
        prompt: "下面哪一句是擬人法？",
        answer: "小貓穿着黑衣服散步。",
        sentence: "小貓穿着黑衣服散步。",
        explain: "「穿衣服散步」像人的活動，所以這是擬人法。",
        imageUrl: "assets/cat-walk.png",
        options: [
          { text: "小貓穿着黑衣服散步。" },
          { text: "小貓是黑色的。" },
          { text: "小貓在門口。" }
        ]
      },
      {
        subject: "小狗",
        prompt: "下面哪一句是擬人法？",
        answer: "小狗熱情地跟客人打招呼。",
        sentence: "小狗熱情地跟客人打招呼。",
        explain: "「打招呼」是人常做的事，所以這是擬人法。",
        imageUrl: "assets/dog-greet.png",
        options: [
          { text: "小狗熱情地跟客人打招呼。" },
          { text: "小狗在叫。" },
          { text: "門口有小狗。" }
        ]
      },
      {
        subject: "青蛙",
        prompt: "下面哪一句是擬人法？",
        answer: "青蛙老師在池邊大聲上課。",
        sentence: "青蛙老師在池邊大聲上課。",
        explain: "「上課」是人會做的事情，所以這是擬人法。",
        imageUrl: "assets/frog-class.png",
        options: [
          { text: "青蛙老師在池邊大聲上課。" },
          { text: "青蛙會叫。" },
          { text: "池塘裡有青蛙。" }
        ]
      },
      {
        subject: "蝴蝶",
        prompt: "下面哪一句是擬人法？",
        answer: "蝴蝶穿着花裙子跳舞。",
        sentence: "蝴蝶穿着花裙子跳舞。",
        explain: "「穿花裙子跳舞」像人的打扮和動作，所以這是擬人法。",
        imageUrl: "assets/butterfly-dance.png",
        options: [
          { text: "蝴蝶穿着花裙子跳舞。" },
          { text: "蝴蝶有翅膀。" },
          { text: "花園裡有蝴蝶。" }
        ]
      },
      {
        subject: "螞蟻",
        prompt: "下面哪一句是擬人法？",
        answer: "螞蟻排着隊去搬家。",
        sentence: "螞蟻排着隊去搬家。",
        explain: "「排隊搬家」像人的活動，所以這是擬人法。",
        imageUrl: "assets/ant-move.png",
        options: [
          { text: "螞蟻排着隊去搬家。" },
          { text: "螞蟻很小。" },
          { text: "地上有螞蟻。" }
        ]
      },
      {
        subject: "小魚",
        prompt: "下面哪一句是擬人法？",
        answer: "小魚在水裡說悄悄話。",
        sentence: "小魚在水裡說悄悄話。",
        explain: "「說悄悄話」是人會做的事，所以這是擬人法。",
        imageUrl: "assets/fish-talk.png",
        options: [
          { text: "小魚在水裡說悄悄話。" },
          { text: "小魚會游泳。" },
          { text: "魚缸裡有小魚。" }
        ]
      },
      {
        subject: "小鴨",
        prompt: "下面哪一句是擬人法？",
        answer: "小鴨穿着黃雨衣去散步。",
        sentence: "小鴨穿着黃雨衣去散步。",
        explain: "「穿雨衣去散步」像人的生活活動，所以這是擬人法。",
        imageUrl: "assets/duck-walk.png",
        options: [
          { text: "小鴨穿着黃雨衣去散步。" },
          { text: "小鴨是黃色的。" },
          { text: "小鴨在水裡。" }
        ]
      },
      {
        subject: "蜜蜂",
        prompt: "下面哪一句是擬人法？",
        answer: "蜜蜂忙着到花店收禮物。",
        sentence: "蜜蜂忙着到花店收禮物。",
        explain: "「收禮物」是人會做的事情，所以這是擬人法。",
        imageUrl: "assets/bee-gift.png",
        options: [
          { text: "蜜蜂忙着到花店收禮物。" },
          { text: "蜜蜂會飛。" },
          { text: "花上有蜜蜂。" }
        ]
      },
      {
        subject: "烏龜",
        prompt: "下面哪一句是擬人法？",
        answer: "烏龜背着小書包去上學。",
        sentence: "烏龜背着小書包去上學。",
        explain: "「背書包上學」是人會做的事情，所以這是擬人法。",
        imageUrl: "assets/turtle-school.png",
        options: [
          { text: "烏龜背着小書包去上學。" },
          { text: "烏龜爬得很慢。" },
          { text: "草地上有烏龜。" }
        ]
      }
    ]
  },
  {
    id: "daily-island",
    name: "生活島",
    intro: "來到生活島，找出把日常用品寫得像人一樣的句子！",
    questions: [
      {
        subject: "時鐘",
        prompt: "下面哪一句是擬人法？",
        answer: "時鐘不停催我起床。",
        sentence: "時鐘不停催我起床。",
        explain: "「催我起床」像人在提醒別人，所以這是擬人法。",
        imageUrl: "assets/clock-call.png",
        options: [
          { text: "時鐘不停催我起床。" },
          { text: "時鐘會走。" },
          { text: "牆上有時鐘。" }
        ]
      },
      {
        subject: "書包",
        prompt: "下面哪一句是擬人法？",
        answer: "書包每天陪我去上學。",
        sentence: "書包每天陪我去上學。",
        explain: "「陪我去上學」像朋友會做的事，所以這是擬人法。",
        imageUrl: "assets/bag-school.png",
        options: [
          { text: "書包每天陪我去上學。" },
          { text: "書包是藍色的。" },
          { text: "桌上有書包。" }
        ]
      },
      {
        subject: "鉛筆",
        prompt: "下面哪一句是擬人法？",
        answer: "鉛筆乖乖站在筆盒裡。",
        sentence: "鉛筆乖乖站在筆盒裡。",
        explain: "「乖乖站着」像人的表現，所以這是擬人法。",
        imageUrl: "assets/pencil-stand.png",
        options: [
          { text: "鉛筆乖乖站在筆盒裡。" },
          { text: "鉛筆很長。" },
          { text: "筆盒裡有鉛筆。" }
        ]
      },
      {
        subject: "橡皮擦",
        prompt: "下面哪一句是擬人法？",
        answer: "橡皮擦努力幫我改錯。",
        sentence: "橡皮擦努力幫我改錯。",
        explain: "「努力幫我」像人做事的樣子，所以這是擬人法。",
        imageUrl: "assets/eraser-help.png",
        options: [
          { text: "橡皮擦努力幫我改錯。" },
          { text: "橡皮擦是白色的。" },
          { text: "桌上有橡皮擦。" }
        ]
      },
      {
        subject: "檯燈",
        prompt: "下面哪一句是擬人法？",
        answer: "檯燈睜大眼睛陪我溫習。",
        sentence: "檯燈睜大眼睛陪我溫習。",
        explain: "「睜大眼睛」和「陪我」都像人的表現，所以這是擬人法。",
        imageUrl: "assets/lamp-study.png",
        options: [
          { text: "檯燈睜大眼睛陪我溫習。" },
          { text: "檯燈很光。" },
          { text: "書桌上有檯燈。" }
        ]
      },
      {
        subject: "大門",
        prompt: "下面哪一句是擬人法？",
        answer: "大門張開嘴巴歡迎大家。",
        sentence: "大門張開嘴巴歡迎大家。",
        explain: "「張開嘴巴歡迎」像人的動作，所以這是擬人法。",
        imageUrl: "assets/door-open.png",
        options: [
          { text: "大門張開嘴巴歡迎大家。" },
          { text: "大門很大。" },
          { text: "學校有大門。" }
        ]
      },
      {
        subject: "雨傘",
        prompt: "下面哪一句是擬人法？",
        answer: "雨傘張開雙手保護我。",
        sentence: "雨傘張開雙手保護我。",
        explain: "「張開雙手保護我」像人的動作，所以這是擬人法。",
        imageUrl: "assets/umbrella-protect.png",
        options: [
          { text: "雨傘張開雙手保護我。" },
          { text: "雨傘是紅色的。" },
          { text: "我有一把雨傘。" }
        ]
      },
      {
        subject: "鞋子",
        prompt: "下面哪一句是擬人法？",
        answer: "鞋子陪我走過長長的路。",
        sentence: "鞋子陪我走過長長的路。",
        explain: "「陪我走路」像朋友會做的事，所以這是擬人法。",
        imageUrl: "assets/shoes-walk.png",
        options: [
          { text: "鞋子陪我走過長長的路。" },
          { text: "鞋子在地上。" },
          { text: "鞋子是新的。" }
        ]
      },
      {
        subject: "窗簾",
        prompt: "下面哪一句是擬人法？",
        answer: "窗簾在微風中輕輕跳舞。",
        sentence: "窗簾在微風中輕輕跳舞。",
        explain: "「跳舞」是人會做的動作，所以這是擬人法。",
        imageUrl: "assets/curtain-dance.png",
        options: [
          { text: "窗簾在微風中輕輕跳舞。" },
          { text: "窗簾很長。" },
          { text: "房間有窗簾。" }
        ]
      },
      {
        subject: "水壺",
        prompt: "下面哪一句是擬人法？",
        answer: "水壺安靜地坐在桌角等我。",
        sentence: "水壺安靜地坐在桌角等我。",
        explain: "「坐着等我」像人的動作，所以這是擬人法。",
        imageUrl: "assets/bottle-wait.png",
        options: [
          { text: "水壺安靜地坐在桌角等我。" },
          { text: "水壺裡有水。" },
          { text: "桌上有水壺。" }
        ]
      }
    ]
  }
];

let currentWorld = null;
let originalQuestions = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let wrongQuestions = [];
let reviewMode = false;
let firstRoundTotal = 0;
let reviewWrongCount = 0;

const startScreen = document.getElementById("startScreen");
const worldScreen = document.getElementById("worldScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const chooseWorldAgainBtn = document.getElementById("chooseWorldAgainBtn");
const backWorldBtn = document.getElementById("backWorldBtn");
const soundBtn = document.getElementById("soundBtn");
const bgmSelect = document.getElementById("bgmSelect");
const musicToggleBtn = document.getElementById("musicToggleBtn");

const questionNo = document.getElementById("questionNo");
const totalNo = document.getElementById("totalNo");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const currentWorldName = document.getElementById("currentWorldName");

const questionImage = document.getElementById("questionImage");
const questionText = document.getElementById("questionText");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const finalText = document.getElementById("finalText");
const instruction = document.getElementById("instruction");
const imageOverlay = document.getElementById("imageOverlay");
const questionArea = document.querySelector(".question-area");

const bgmAudio = new Audio();
bgmAudio.loop = true;
bgmAudio.volume = 0.35;
bgmAudio.preload = "auto";

startBtn.addEventListener("click", () => {
  showScreen("world");

  if (bgmSelect.value && bgmAudio.paused) {
    setBackgroundMusic(bgmSelect.value, true);
  }
});

restartBtn.addEventListener("click", () => {
  if (currentWorld) {
    startWorld(currentWorld.id);
  } else {
    showScreen("world");
  }
});

chooseWorldAgainBtn.addEventListener("click", () => {
  showScreen("world");
});

backWorldBtn.addEventListener("click", () => {
  showScreen("world");
});

nextBtn.addEventListener("click", goNext);

soundBtn.addEventListener("click", () => {
  const q = currentQuestions[currentIndex];
  if (q) {
    speak(`${q.prompt}。${q.answer}`);
  } else if (currentWorld) {
    speak(currentWorld.intro);
  }
});

bgmSelect.addEventListener("change", () => {
  const selectedSrc = bgmSelect.value;
  setBackgroundMusic(selectedSrc, true);
});

musicToggleBtn.addEventListener("click", () => {
  toggleBackgroundMusic();
});

bgmAudio.addEventListener("play", updateMusicButton);
bgmAudio.addEventListener("pause", updateMusicButton);

document.querySelectorAll(".world-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    startWorld(btn.dataset.worldId);
  });
});

function startWorld(worldId) {
  const selectedWorld = worlds.find(world => world.id === worldId);
  if (!selectedWorld) return;

  currentWorld = selectedWorld;
  originalQuestions = [...selectedWorld.questions];
  currentQuestions = [...selectedWorld.questions];
  currentIndex = 0;
  score = 0;
  answered = false;
  wrongQuestions = [];
  reviewMode = false;
  firstRoundTotal = selectedWorld.questions.length;
  reviewWrongCount = 0;

  currentWorldName.textContent = currentWorld.name;
  totalNo.textContent = currentQuestions.length;
  instruction.textContent = currentWorld.intro;

  showScreen("game");
  renderQuestion();
}

function showScreen(name) {
  startScreen.classList.remove("active");
  worldScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  endScreen.classList.remove("active");

  if (name === "start") startScreen.classList.add("active");
  if (name === "world") worldScreen.classList.add("active");
  if (name === "game") gameScreen.classList.add("active");
  if (name === "end") endScreen.classList.add("active");
}

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function renderQuestion() {
  answered = false;
  nextBtn.classList.add("hidden");
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";

  imageOverlay.textContent = "";
  imageOverlay.classList.add("hidden");
  imageOverlay.classList.remove("show");

  questionArea.classList.remove("shake");

  const q = currentQuestions[currentIndex];
  if (!q) return;

  questionNo.textContent = currentIndex + 1;
  totalNo.textContent = currentQuestions.length;
  scoreEl.textContent = score;
  questionText.textContent = q.prompt || `下面哪一句是描寫「${q.subject}」的擬人法？`;

  if (reviewMode) {
    instruction.textContent = `錯題重溫：第 ${currentIndex + 1} / ${currentQuestions.length} 題`;
  } else {
    instruction.textContent = currentWorld.intro;
  }

  const progress = (currentIndex / currentQuestions.length) * 100;
  progressBar.style.width = `${progress}%`;

  questionImage.onerror = function () {
    this.onerror = null;
    this.src = "assets/fallback.png";
  };

  questionImage.src = q.imageUrl || "assets/fallback.png";
  questionImage.alt = q.subject;

  optionsEl.innerHTML = "";

  const shuffledOptions = shuffleArray(q.options);

  shuffledOptions.forEach(option => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option.text;
    btn.addEventListener("click", () => checkAnswer(option.text, btn));
    optionsEl.appendChild(btn);
  });

  speak(questionText.textContent);
}

function checkAnswer(selected, selectedBtn) {
  if (answered) return;
  answered = true;

  const q = currentQuestions[currentIndex];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => btn.classList.add("disabled"));

  if (selected === q.answer) {
    score++;
    scoreEl.textContent = score;
    selectedBtn.classList.add("correct");

    feedbackEl.textContent = `答對了！${q.explain}`;
    feedbackEl.className = "feedback good";

    imageOverlay.textContent = q.sentence;
    imageOverlay.classList.remove("hidden");
    imageOverlay.classList.add("show");

    speak(`答對了。${q.sentence}。${q.explain}`);
  } else {
    selectedBtn.classList.add("wrong");

    if (!wrongQuestions.includes(q)) {
      wrongQuestions.push(q);
    }

    buttons.forEach(btn => {
      if (btn.textContent === q.answer) {
        btn.classList.add("correct");
      }
    });

    imageOverlay.textContent = "";
    imageOverlay.classList.add("hidden");
    imageOverlay.classList.remove("show");

    feedbackEl.textContent = `再試下記住：${q.sentence} ${q.explain}`;
    feedbackEl.className = "feedback bad";

    questionArea.classList.remove("shake");
    void questionArea.offsetWidth;
    questionArea.classList.add("shake");

    setTimeout(() => {
      questionArea.classList.remove("shake");
    }, 400);

    speak(`再試下。${q.sentence}。${q.explain}`);
  }

  nextBtn.classList.remove("hidden");
}

function goNext() {
  currentIndex++;

  if (currentIndex >= currentQuestions.length) {
    finishWorld();
    return;
  }

  renderQuestion();
}

function finishWorld() {
  if (!reviewMode && wrongQuestions.length > 0) {
    reviewMode = true;
    currentQuestions = [...wrongQuestions];
    reviewWrongCount = wrongQuestions.length;
    currentIndex = 0;
    answered = false;
    wrongQuestions = [];

    instruction.textContent = `錯題重溫開始！一起再挑戰 ${reviewWrongCount} 題。`;
    totalNo.textContent = currentQuestions.length;
    progressBar.style.width = "0%";

    speak(`錯題重溫開始，一共有 ${reviewWrongCount} 題。`);
    renderQuestion();
    return;
  }

  progressBar.style.width = "100%";

  if (reviewMode) {
    if (wrongQuestions.length > 0) {
      finalText.textContent = `你完成了${currentWorld.name}，亦完成了一輪錯題重溫！今次第一輪共有 ${firstRoundTotal} 題，重溫了 ${reviewWrongCount} 題，最後仍有 ${wrongQuestions.length} 題可以再練習。`;
    } else {
      finalText.textContent = `你好叻！你完成了${currentWorld.name}，亦完成錯題重溫，全部錯題都訂正好了！`;
    }
  } else {
    finalText.textContent = `你好叻！你完成了${currentWorld.name}，找到 ${score} 顆擬人星星，共完成 ${firstRoundTotal} 關！`;
  }

  showScreen("end");
  speak(finalText.textContent);
}

function updateMusicButton() {
  if (!bgmSelect.value) {
    musicToggleBtn.textContent = "🎵 播放音樂";
    return;
  }

  if (bgmAudio.paused) {
    musicToggleBtn.textContent = "🎵 播放音樂";
  } else {
    musicToggleBtn.textContent = "⏸️ 暫停音樂";
  }
}

function setBackgroundMusic(src, shouldPlay = false) {
  if (!src) {
    bgmAudio.pause();
    bgmAudio.removeAttribute("src");
    bgmAudio.load();
    updateMusicButton();
    return;
  }

  const currentSrc = bgmAudio.getAttribute("src");
  const changed = currentSrc !== src;

  if (changed) {
    bgmAudio.src = src;
    bgmAudio.setAttribute("src", src);
    bgmAudio.load();
  }

  if (shouldPlay) {
    bgmAudio.play()
      .then(() => {
        updateMusicButton();
      })
      .catch(() => {
        updateMusicButton();
      });
  } else {
    updateMusicButton();
  }
}

function toggleBackgroundMusic() {
  const selectedSrc = bgmSelect.value;

  if (!selectedSrc) {
    updateMusicButton();
    return;
  }

  const currentSrc = bgmAudio.getAttribute("src");

  if (!currentSrc) {
    setBackgroundMusic(selectedSrc, true);
    return;
  }

  if (bgmAudio.paused) {
    bgmAudio.play()
      .then(() => {
        updateMusicButton();
      })
      .catch(() => {
        updateMusicButton();
      });
  } else {
    bgmAudio.pause();
    updateMusicButton();
  }
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-HK";
  utterance.rate = 0.85;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const zhVoice = voices.find(v =>
    v.lang === "zh-HK" ||
    v.lang === "zh-TW" ||
    v.lang === "zh-CN"
  );

  if (zhVoice) {
    utterance.voice = zhVoice;
  }

  window.speechSynthesis.speak(utterance);
}

updateMusicButton();
